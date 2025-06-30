// LinkedIn API integration utilities

export interface LinkedInAuthConfig {
  clientId: string
  redirectUri: string
  scope: string[]
}

export interface LinkedInPostData {
  text: string
  media?: Array<{
    type: "image" | "video"
    url: string
  }>
  linkPreview?: {
    url: string
    title: string
    description: string
  }
}

export class LinkedInAPI {
  private accessToken: string | null = null
  private config: LinkedInAuthConfig

  constructor(config: LinkedInAuthConfig) {
    this.config = config
  }

  // Generate LinkedIn OAuth URL
  getAuthUrl(): string {
    const params = new URLSearchParams({
      response_type: "code",
      client_id: this.config.clientId,
      redirect_uri: this.config.redirectUri,
      scope: this.config.scope.join(" "),
      state: Math.random().toString(36).substring(7),
    })

    return `https://www.linkedin.com/oauth/v2/authorization?${params.toString()}`
  }

  // Exchange code for access token
  async exchangeCodeForToken(code: string): Promise<string> {
    // This would typically be done on your backend for security
    const response = await fetch("/api/linkedin/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    })

    const data = await response.json()
    this.accessToken = data.access_token
    return this.accessToken
  }

  // Post to LinkedIn using API
  async createPost(postData: LinkedInPostData): Promise<any> {
    if (!this.accessToken) {
      throw new Error("Not authenticated with LinkedIn")
    }

    // Get user profile first
    const profileResponse = await fetch("https://api.linkedin.com/v2/people/~", {
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
        "Content-Type": "application/json",
      },
    })

    const profile = await profileResponse.json()
    const personUrn = profile.id

    // Create the post
    const postPayload = {
      author: `urn:li:person:${personUrn}`,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: {
            text: postData.text,
          },
          shareMediaCategory: postData.media?.length ? "IMAGE" : "NONE",
          ...(postData.media?.length && {
            media: postData.media.map((item) => ({
              status: "READY",
              description: {
                text: "Shared via LinkedIn Post Preview",
              },
              media: item.url,
              title: {
                text: "Shared Image",
              },
            })),
          }),
        },
      },
      visibility: {
        "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC",
      },
    }

    const response = await fetch("https://api.linkedin.com/v2/ugcPosts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(postPayload),
    })

    return response.json()
  }

  // Simple share URL approach (works without API)
  static generateShareUrl(text: string, url?: string): string {
    const params = new URLSearchParams()

    if (text) {
      params.append("text", text.substring(0, 1300)) // LinkedIn's character limit
    }

    if (url) {
      params.append("url", url)
    }

    return `https://www.linkedin.com/sharing/share-offsite/?${params.toString()}`
  }

  // Generate intent URL for posting
  static generateIntentUrl(text: string): string {
    const params = new URLSearchParams({
      text: text.substring(0, 1300),
    })

    return `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text.substring(0, 1300))}`
  }
}

// Default configuration (you'd replace with your actual LinkedIn app credentials)
export const DEFAULT_LINKEDIN_CONFIG: LinkedInAuthConfig = {
  clientId: "your-linkedin-client-id", // Replace with your LinkedIn app client ID
  redirectUri: `${typeof window !== "undefined" ? window.location.origin : ""}/linkedin/callback`,
  scope: ["r_liteprofile", "w_member_social"],
}

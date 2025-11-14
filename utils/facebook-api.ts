// Facebook API integration utilities

export interface FacebookAuthConfig {
  appId: string
  redirectUri: string
  scope: string[]
}

export interface FacebookPostData {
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

export class FacebookAPI {
  private accessToken: string | null = null
  private config: FacebookAuthConfig

  constructor(config: FacebookAuthConfig) {
    this.config = config
  }

  // Generate Facebook OAuth URL
  getAuthUrl(): string {
    const params = new URLSearchParams({
      client_id: this.config.appId,
      redirect_uri: this.config.redirectUri,
      scope: this.config.scope.join(","),
      response_type: "token",
      state: Math.random().toString(36).substring(7),
    })

    return `https://www.facebook.com/v18.0/dialog/oauth?${params.toString()}`
  }

  // Exchange code for access token (for server-side flow)
  async exchangeCodeForToken(code: string): Promise<string> {
    // This would typically be done on your backend for security
    const response = await fetch("/api/facebook/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    })

    const data = await response.json()
    this.accessToken = data.access_token
    return this.accessToken
  }

  // Post to Facebook using API
  async createPost(postData: FacebookPostData): Promise<any> {
    if (!this.accessToken) {
      throw new Error("Not authenticated with Facebook")
    }

    // Get user profile first
    const profileResponse = await fetch(
      `https://graph.facebook.com/v18.0/me?access_token=${this.accessToken}`
    )
    const profile = await profileResponse.json()

    // Prepare post data
    const postPayload: any = {
      message: postData.text,
    }

    // Add link if provided
    if (postData.linkPreview) {
      postPayload.link = postData.linkPreview.url
    }

    // Create the post
    const response = await fetch(
      `https://graph.facebook.com/v18.0/${profile.id}/feed?access_token=${this.accessToken}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(postPayload),
      }
    )

    return response.json()
  }

  // Simple share URL approach (works without API)
  static generateShareUrl(text: string, url?: string): string {
    const params = new URLSearchParams()

    if (url) {
      params.append("u", url)
    }

    if (text) {
      params.append("quote", text.substring(0, 5000)) // Facebook's character limit
    }

    return `https://www.facebook.com/sharer/sharer.php?${params.toString()}`
  }

  // Generate intent URL for posting
  static generateIntentUrl(text: string): string {
    const params = new URLSearchParams({
      text: text.substring(0, 5000),
    })

    return `https://www.facebook.com/?${params.toString()}`
  }
}

// Default configuration (you'd replace with your actual Facebook app credentials)
export const DEFAULT_FACEBOOK_CONFIG: FacebookAuthConfig = {
  appId: "your-facebook-app-id", // Replace with your Facebook app ID
  redirectUri: `${typeof window !== "undefined" ? window.location.origin : ""}/facebook/callback`,
  scope: ["public_profile", "publish_actions"],
}


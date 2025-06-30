"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { LinkedinIcon, ExternalLink, Settings, CheckCircle, AlertCircle } from "lucide-react"
import { LinkedInAPI, DEFAULT_LINKEDIN_CONFIG, type LinkedInPostData } from "../utils/linkedin-api"

interface LinkedInPostButtonProps {
  postText: string
  media: Array<{ type: "image" | "video"; url: string }>
  linkPreview?: {
    url: string
    title: string
    description: string
  }
  disabled?: boolean
}

export function LinkedInPostButton({ postText, media, linkPreview, disabled }: LinkedInPostButtonProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isPosting, setIsPosting] = useState(false)
  const [postResult, setPostResult] = useState<{ success: boolean; message: string } | null>(null)
  const [linkedInAPI] = useState(() => new LinkedInAPI(DEFAULT_LINKEDIN_CONFIG))

  // Simple share approach - opens LinkedIn with pre-filled content
  const shareToLinkedIn = () => {
    const shareUrl = linkPreview
      ? LinkedInAPI.generateShareUrl(postText, linkPreview.url)
      : LinkedInAPI.generateIntentUrl(postText)

    window.open(shareUrl, "_blank", "width=600,height=600,scrollbars=yes,resizable=yes")
    setIsDialogOpen(false)
  }

  // Advanced API approach (requires authentication)
  const postViaAPI = async () => {
    setIsPosting(true)
    setPostResult(null)

    try {
      // Check if we have an access token
      const accessToken = localStorage.getItem("linkedin_access_token")

      if (!accessToken) {
        // Redirect to LinkedIn OAuth
        const authUrl = linkedInAPI.getAuthUrl()
        window.location.href = authUrl
        return
      }

      // Prepare post data
      const postData: LinkedInPostData = {
        text: postText,
        media: media.map((item) => ({ type: item.type, url: item.url })),
        linkPreview: linkPreview,
      }

      // Post to LinkedIn
      await linkedInAPI.createPost(postData)

      setPostResult({
        success: true,
        message: "Successfully posted to LinkedIn!",
      })
    } catch (error) {
      setPostResult({
        success: false,
        message: `Failed to post: ${error instanceof Error ? error.message : "Unknown error"}`,
      })
    } finally {
      setIsPosting(false)
    }
  }

  const hasContent = postText.trim() || media.length > 0 || linkPreview

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white" disabled={disabled || !hasContent}>
          <LinkedinIcon className="w-4 h-4 mr-2" />
          Post to LinkedIn
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <LinkedinIcon className="w-5 h-5 text-blue-600" />
            Post to LinkedIn
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Post Preview */}
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Preview:</p>
            <p className="text-sm line-clamp-3">{postText || "No text content"}</p>
            {media.length > 0 && <p className="text-xs text-gray-500 mt-1">{media.length} media item(s)</p>}
            {linkPreview && <p className="text-xs text-blue-600 mt-1">Link: {linkPreview.url}</p>}
          </div>

          {/* Posting Options */}
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-sm mb-2">Choose posting method:</h4>

              {/* Simple Share Option */}
              <Button onClick={shareToLinkedIn} variant="outline" className="w-full justify-start mb-2">
                <ExternalLink className="w-4 h-4 mr-2" />
                <div className="text-left">
                  <div className="font-medium">Quick Share</div>
                  <div className="text-xs text-gray-500">Opens LinkedIn with pre-filled content</div>
                </div>
              </Button>

              {/* API Option */}
              <Button onClick={postViaAPI} variant="outline" className="w-full justify-start" disabled={isPosting}>
                <Settings className="w-4 h-4 mr-2" />
                <div className="text-left">
                  <div className="font-medium">Direct Post (API)</div>
                  <div className="text-xs text-gray-500">
                    {isPosting ? "Posting..." : "Requires LinkedIn app setup"}
                  </div>
                </div>
              </Button>
            </div>

            {/* Result Message */}
            {postResult && (
              <div
                className={`p-3 rounded-lg flex items-start gap-2 ${
                  postResult.success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
                }`}
              >
                {postResult.success ? (
                  <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                )}
                <p className="text-sm">{postResult.message}</p>
              </div>
            )}

            {/* Setup Instructions */}
            <div className="text-xs text-gray-500 p-3 bg-blue-50 rounded-lg">
              <p className="font-medium mb-1">For API posting:</p>
              <p>1. Create a LinkedIn app at developer.linkedin.com</p>
              <p>2. Add your client ID to the configuration</p>
              <p>3. Set up OAuth redirect handling</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

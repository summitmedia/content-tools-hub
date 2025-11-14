"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { AlertCircle, CheckCircle, ExternalLink, Settings } from "lucide-react"
import { useState } from "react"
import { FacebookIcon } from "./facebook-icon"
import { DEFAULT_FACEBOOK_CONFIG, FacebookAPI, type FacebookPostData } from "../utils/facebook-api"

interface FacebookPostButtonProps {
  postText: string
  media: Array<{ type: "image" | "video"; url: string }>
  linkPreview?: {
    url: string
    title: string
    description: string
  }
  disabled?: boolean
}

export function FacebookPostButton({ postText, media, linkPreview, disabled }: FacebookPostButtonProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isPosting, setIsPosting] = useState(false)
  const [postResult, setPostResult] = useState<{ success: boolean; message: string } | null>(null)
  const [facebookAPI] = useState(() => new FacebookAPI(DEFAULT_FACEBOOK_CONFIG))

  // Simple share approach - opens Facebook with pre-filled content
  const shareToFacebook = () => {
    const shareUrl = linkPreview
      ? FacebookAPI.generateShareUrl(postText, linkPreview.url)
      : FacebookAPI.generateIntentUrl(postText)

    window.open(shareUrl, "_blank", "width=600,height=600,scrollbars=yes,resizable=yes")
    setIsDialogOpen(false)
  }

  // Advanced API approach (requires authentication)
  const postViaAPI = async () => {
    setIsPosting(true)
    setPostResult(null)

    try {
      // Check if we have an access token
      const accessToken = localStorage.getItem("facebook_access_token")

      if (!accessToken) {
        // Redirect to Facebook OAuth
        const authUrl = facebookAPI.getAuthUrl()
        window.location.href = authUrl
        return
      }

      // Prepare post data
      const postData: FacebookPostData = {
        text: postText,
        media: media.map((item) => ({ type: item.type, url: item.url })),
        linkPreview: linkPreview,
      }

      // Post to Facebook
      await facebookAPI.createPost(postData)

      setPostResult({
        success: true,
        message: "Successfully posted to Facebook!",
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
        <Button className="bg-[#1877F2] hover:bg-[#166FE5] text-white" disabled={disabled || !hasContent}>
          <FacebookIcon className="w-4 h-4 mr-2" />
          Post to Facebook
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FacebookIcon className="w-5 h-5 text-[#1877F2]" />
            Post to Facebook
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
              <Button onClick={shareToFacebook} variant="outline" className="w-full justify-start mb-2">
                <ExternalLink className="w-4 h-4 mr-2" />
                <div className="text-left">
                  <div className="font-medium">Quick Share</div>
                  <div className="text-xs text-gray-500">Opens Facebook with pre-filled content</div>
                </div>
              </Button>

              {/* API Option */}
              <Button onClick={postViaAPI} variant="outline" className="w-full justify-start" disabled={isPosting}>
                <Settings className="w-4 h-4 mr-2" />
                <div className="text-left">
                  <div className="font-medium">Direct Post (API)</div>
                  <div className="text-xs text-gray-500">
                    {isPosting ? "Posting..." : "Requires Facebook app setup"}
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
              <p>1. Create a Facebook app at developers.facebook.com</p>
              <p>2. Add your app ID to the configuration</p>
              <p>3. Set up OAuth redirect handling</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}


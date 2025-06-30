"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Copy,
    Download,
    ExternalLink,
    Globe,
    ImageIcon,
    Loader2,
    MessageCircle,
    MoreHorizontal,
    Plus,
    Repeat2,
    Send,
    ThumbsUp,
    Video,
} from "lucide-react"
import Image from "next/image"
import { useCallback, useState } from "react"
import { AIContentAnalyzer } from "./components/ai-content-analyzer"
import { AIContentHighlighter } from "./components/ai-content-highlighter"
import { LinkedInPostButton } from "./components/linkedin-post-button"
import { fetchLinkMetadata, SAMPLE_URLS } from "./utils/link-parser"

interface MediaItem {
  type: "image" | "video"
  url: string
  alt?: string
}

interface LinkPreview {
  url: string
  title: string
  description: string
  image?: string
  domain: string
}

export default function LinkedInPostPreview() {
  const [postText, setPostText] = useState("")
  const [authorName, setAuthorName] = useState("Your Name")
  const [authorTitle, setAuthorTitle] = useState("Your Professional Title")
  const [authorAvatar, setAuthorAvatar] = useState("/placeholder.svg?height=48&width=48")
  const [media, setMedia] = useState<MediaItem[]>([])
  const [linkPreview, setLinkPreview] = useState<LinkPreview | null>(null)
  const [showLinkForm, setShowLinkForm] = useState(false)
  const [linkUrl, setLinkUrl] = useState("")
  const [isLoadingLink, setIsLoadingLink] = useState(false)
  const [linkError, setLinkError] = useState<string | null>(null)
  const [isVerified, setIsVerified] = useState(false)
  const [timestamp, setTimestamp] = useState("1h")

  const addImage = () => {
    const imageUrl = prompt("Enter image URL:")
    if (imageUrl) {
      setMedia([...media, { type: "image", url: imageUrl, alt: "Post image" }])
    }
  }

  const addVideo = () => {
    const videoUrl = prompt("Enter video URL:")
    if (videoUrl) {
      setMedia([...media, { type: "video", url: videoUrl }])
    }
  }

  const addLinkPreview = async () => {
    if (!linkUrl.trim()) return

    setIsLoadingLink(true)
    setLinkError(null)

    try {
      const metadata = await fetchLinkMetadata(linkUrl.trim())
      setLinkPreview(metadata)
      setShowLinkForm(false)
      setLinkUrl("")
    } catch (error) {
      setLinkError("Failed to fetch link information. Please check the URL and try again.")
      console.error("Link fetch error:", error)
    } finally {
      setIsLoadingLink(false)
    }
  }

  const removeMedia = (index: number) => {
    setMedia(media.filter((_, i) => i !== index))
  }

  const removeLinkPreview = () => {
    setLinkPreview(null)
    setLinkError(null)
  }

  const handleSampleUrlClick = useCallback(
    (url: string) => {
      setLinkUrl(url)
    },
    [setLinkUrl],
  )

  const copyPostText = async () => {
    try {
      await navigator.clipboard.writeText(postText)
      // You could add a toast notification here
    } catch (error) {
      console.error("Failed to copy text:", error)
    }
  }

  const exportAsText = () => {
    const content = `${postText}\n\n${linkPreview ? `Link: ${linkPreview.url}` : ""}`
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "linkedin-post.txt"
    a.click()
    URL.revokeObjectURL(url)
  }

  const hasContent = postText.trim() || media.length > 0 || linkPreview

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Editor Panel */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Compose Your Post</h2>

          {/* Profile Settings */}
          <Card className="p-4 space-y-4">
            <h3 className="font-semibold">Profile Settings</h3>
            <div className="space-y-2">
              <Input placeholder="Your Name" value={authorName} onChange={(e) => setAuthorName(e.target.value)} />
              <Input
                placeholder="Your Professional Title"
                value={authorTitle}
                onChange={(e) => setAuthorTitle(e.target.value)}
              />
              <Input placeholder="Avatar URL" value={authorAvatar} onChange={(e) => setAuthorAvatar(e.target.value)} />
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="verified"
                  checked={isVerified}
                  onChange={(e) => setIsVerified(e.target.checked)}
                />
                <label htmlFor="verified" className="text-sm">
                  Verified account
                </label>
              </div>
              <Input
                placeholder="Timestamp (e.g., 1h, 2d, 1w)"
                value={timestamp}
                onChange={(e) => setTimestamp(e.target.value)}
              />
            </div>
          </Card>

          {/* Post Content */}
          <Card className="p-4 space-y-4">
            <h3 className="font-semibold">Post Content</h3>
            <Textarea
              placeholder="What's on your mind?"
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              rows={6}
              className="resize-none"
            />

            {/* Character Counter */}
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>{postText.length}/1300 characters</span>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={copyPostText} disabled={!postText}>
                  <Copy className="w-4 h-4 mr-1" />
                  Copy
                </Button>
                <Button variant="ghost" size="sm" onClick={exportAsText} disabled={!hasContent}>
                  <Download className="w-4 h-4 mr-1" />
                  Export
                </Button>
              </div>
            </div>

            {/* Media Controls */}
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={addImage}>
                <ImageIcon className="w-4 h-4 mr-2" />
                Add Image
              </Button>
              <Button variant="outline" size="sm" onClick={addVideo}>
                <Video className="w-4 h-4 mr-2" />
                Add Video
              </Button>
              <Button variant="outline" size="sm" onClick={() => setShowLinkForm(!showLinkForm)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Link
              </Button>
            </div>

            {/* Link Form */}
            {showLinkForm && (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter URL (e.g., https://example.com)"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addLinkPreview()}
                  />
                  <Button onClick={addLinkPreview} disabled={isLoadingLink || !linkUrl.trim()}>
                    {isLoadingLink ? <Loader2 className="w-4 h-4 animate-spin" /> : "Fetch"}
                  </Button>
                </div>

                {/* Sample URLs */}
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Try these sample URLs:</p>
                  <div className="flex flex-wrap gap-1">
                    {SAMPLE_URLS.map((url) => (
                      <Button
                        key={url}
                        variant="ghost"
                        size="sm"
                        className="text-xs h-6 px-2"
                        onClick={() => handleSampleUrlClick(url)}
                      >
                        {new URL(url).hostname.replace("www.", "")}
                      </Button>
                    ))}
                  </div>
                </div>

                {linkError && <div className="text-red-600 text-sm p-2 bg-red-50 rounded">{linkError}</div>}
              </div>
            )}

            {/* Media Preview */}
            {media.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium">Media:</h4>
                {media.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm">
                      {item.type}: {item.url.substring(0, 50)}...
                    </span>
                    <Button variant="ghost" size="sm" onClick={() => removeMedia(index)}>
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {/* Link Preview */}
            {linkPreview && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Link Preview:</h4>
                  <Button variant="ghost" size="sm" onClick={removeLinkPreview}>
                    Remove
                  </Button>
                </div>
                <div className="p-3 bg-gray-50 rounded space-y-1">
                  <div className="flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-medium">{linkPreview.title}</span>
                  </div>
                  <p className="text-xs text-gray-600">{linkPreview.description}</p>
                  <p className="text-xs text-blue-600">{linkPreview.domain}</p>
                </div>
              </div>
            )}

            {/* Post to LinkedIn Button */}
            <div className="pt-4 border-t">
              <LinkedInPostButton postText={postText} media={media} linkPreview={linkPreview} disabled={!hasContent} />
            </div>
          </Card>

          {/* AI Content Analysis */}
          <AIContentAnalyzer text={postText} />
        </div>

        {/* Preview Panel */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Preview</h2>

          {/* LinkedIn Post Preview */}
          <Card className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            {/* Post Header */}
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={authorAvatar || "/placeholder.svg"} alt={authorName} />
                    <AvatarFallback>
                      {authorName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-1">
                      <h3 className="font-semibold text-gray-900">{authorName}</h3>
                      {isVerified && (
                        <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                      <span className="text-gray-500">•</span>
                      <span className="text-gray-500 text-sm">You</span>
                    </div>
                    <p className="text-gray-600 text-sm">{authorTitle}</p>
                    <div className="flex items-center space-x-1 text-gray-500 text-sm">
                      <span>{timestamp}</span>
                      <span>•</span>
                      <Globe className="w-3 h-3" />
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Post Content */}
            {postText && (
              <div className="px-4 pb-4">
                <AIContentHighlighter text={postText} className="text-gray-900 whitespace-pre-wrap" />
              </div>
            )}

            {/* Media Content */}
            {media.length > 0 && (
              <div className="relative">
                {media.length === 1 ? (
                  <div className="w-full">
                    {media[0].type === "image" ? (
                      <Image
                        src={media[0].url || "/placeholder.svg"}
                        alt={media[0].alt || "Post image"}
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover"
                      />
                    ) : (
                      <div className="w-full h-64 bg-gray-900 flex items-center justify-center">
                        <Video className="w-12 h-12 text-white" />
                      </div>
                    )}
                  </div>
                ) : media.length === 2 ? (
                  <div className="grid grid-cols-2 gap-1">
                    {media.map((item, index) => (
                      <div key={index} className="aspect-square">
                        {item.type === "image" ? (
                          <Image
                            src={item.url || "/placeholder.svg"}
                            alt={item.alt || "Post image"}
                            width={300}
                            height={300}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                            <Video className="w-8 h-8 text-white" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-1">
                    <div className="row-span-2">
                      {media[0].type === "image" ? (
                        <Image
                          src={media[0].url || "/placeholder.svg"}
                          alt={media[0].alt || "Post image"}
                          width={300}
                          height={400}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                          <Video className="w-8 h-8 text-white" />
                        </div>
                      )}
                    </div>
                    {media.slice(1, 3).map((item, index) => (
                      <div key={index} className="aspect-square relative">
                        {item.type === "image" ? (
                          <Image
                            src={item.url || "/placeholder.svg"}
                            alt={item.alt || "Post image"}
                            width={150}
                            height={150}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                            <Video className="w-6 h-6 text-white" />
                          </div>
                        )}
                        {index === 1 && media.length > 3 && (
                          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                            <span className="text-white font-semibold">+{media.length - 3}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Link Preview */}
            {linkPreview && (
              <div className="mx-4 mb-4 border border-gray-200 rounded-lg overflow-hidden hover:shadow-sm transition-shadow cursor-pointer">
                {linkPreview.image && (
                  <div className="relative w-full h-48">
                    <Image
                      src={linkPreview.image || "/placeholder.svg"}
                      alt="Link preview"
                      fill
                      className="object-cover"
                      onError={(e) => {
                        // Hide image if it fails to load
                        e.currentTarget.style.display = "none"
                      }}
                    />
                  </div>
                )}
                <div className="p-3">
                  <p className="text-xs text-gray-500 uppercase font-medium">{linkPreview.domain}</p>
                  <h4 className="font-semibold text-gray-900 text-sm mt-1 line-clamp-2">{linkPreview.title}</h4>
                  <p className="text-gray-600 text-sm mt-1 line-clamp-2">{linkPreview.description}</p>
                </div>
              </div>
            )}

            {/* Engagement Section */}
            <div className="px-4 py-3 border-t border-gray-100">
              <div className="flex items-center justify-between text-gray-500 text-sm mb-3">
                <div className="flex items-center space-x-1">
                  <div className="flex -space-x-1">
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                      <ThumbsUp className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  <span>You and 42 others</span>
                </div>
                <div className="flex space-x-4">
                  <span>8 comments</span>
                  <span>2 reposts</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <Button variant="ghost" className="flex-1 text-gray-600 hover:bg-gray-50">
                  <ThumbsUp className="w-4 h-4 mr-2" />
                  Like
                </Button>
                <Button variant="ghost" className="flex-1 text-gray-600 hover:bg-gray-50">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Comment
                </Button>
                <Button variant="ghost" className="flex-1 text-gray-600 hover:bg-gray-50">
                  <Repeat2 className="w-4 h-4 mr-2" />
                  Repost
                </Button>
                <Button variant="ghost" className="flex-1 text-gray-600 hover:bg-gray-50">
                  <Send className="w-4 h-4 mr-2" />
                  Send
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

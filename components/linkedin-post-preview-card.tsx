"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
    Globe,
    MessageCircle,
    MoreHorizontal,
    Repeat2,
    Send,
    ThumbsUp,
    Video,
} from "lucide-react"
import Image from "next/image"
import { AIContentHighlighter } from "./ai-content-highlighter"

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

interface LinkedInPostPreviewCardProps {
  postText: string
  authorName?: string
  authorTitle?: string
  authorAvatar?: string
  isVerified?: boolean
  timestamp?: string
  media?: MediaItem[]
  linkPreview?: LinkPreview | null
}

export function LinkedInPostPreviewCard({
  postText,
  authorName = "Your Name",
  authorTitle = "Your Professional Title",
  authorAvatar = "/placeholder.svg?height=48&width=48",
  isVerified = false,
  timestamp = "1h",
  media = [],
  linkPreview = null,
}: LinkedInPostPreviewCardProps) {
  return (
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
  )
} 
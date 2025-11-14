import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, FileText, Linkedin } from "lucide-react"
import Link from "next/link"
import { FacebookIcon } from "@/components/facebook-icon"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Content Tools Hub
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional tools for content analysis and social media optimization
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Article Analysis Tool */}
          <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-gray-800">Article Analysis</CardTitle>
              <CardDescription className="text-gray-600">
                AI-powered article summarization and key insights extraction
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="text-sm text-gray-500 space-y-2">
                <p>• Extract key points and context</p>
                <p>• Understand why it matters</p>
                <p>• Get actionable insights</p>
              </div>
              <Link href="/article-analysis">
                <Button className="w-full group-hover:bg-blue-600 transition-colors">
                  Start Analysis
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* LinkedIn Preview Tool */}
          <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-emerald-200">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-emerald-200 transition-colors">
                <Linkedin className="w-8 h-8 text-emerald-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-gray-800">LinkedIn Preview</CardTitle>
              <CardDescription className="text-gray-600">
                Preview and optimize your LinkedIn posts before publishing
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="text-sm text-gray-500 space-y-2">
                <p>• Real-time post preview</p>
                <p>• Link preview generation</p>
                <p>• AI content optimization</p>
              </div>
              <Link href="/linkedin-preview">
                <Button className="w-full group-hover:bg-emerald-600 transition-colors">
                  Create Post
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Facebook Preview Tool */}
          <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                <FacebookIcon className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-gray-800">Facebook Preview</CardTitle>
              <CardDescription className="text-gray-600">
                Preview and optimize your Facebook posts before publishing
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="text-sm text-gray-500 space-y-2">
                <p>• Real-time post preview</p>
                <p>• Link preview generation</p>
                <p>• AI content optimization</p>
              </div>
              <Link href="/facebook-preview">
                <Button className="w-full bg-[#1877F2] hover:bg-[#166FE5] text-white transition-colors">
                  Create Post
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-gray-500">
          <p>Choose a tool to get started with your content creation workflow</p>
        </div>
      </div>
    </div>
  )
}

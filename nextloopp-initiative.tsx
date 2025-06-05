"use client"

import type React from "react"

import { useGenerateArticleSummary } from "@/baml_client/react/hooks"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle, ArrowRight, CheckCircle2, Compass, Eye, FileText, Globe, ListChecks, Loader2 } from "lucide-react"
import { useState } from "react"

interface ArticleData {
    title: string
    key_points: string[]
    one_sentence_context: string
    why_it_matters: string
    big_picture: string
    what_to_watch: string[]
}

const defaultData: ArticleData = {
    title: "Nextloopp Initiative Expands to Americas to Boost Food-Grade Polypropylene Recycling",
    key_points: [
        "Nextloopp, led by Nextek Ltd., aims to enhance the recycling of food-grade polypropylene (PP) in the U.S., where over 90% of PP ends up in landfills.",
        "The initiative leverages AI-driven sorting technology and collaborative innovations to improve the quality and efficiency of recycled PP.",
        "Nextloopp Americas will work with local partners to upgrade recycling infrastructure and support recyclers in meeting food-grade standards.",
    ],
    one_sentence_context:
        "Nextloopp is expanding its successful UK-based initiative to the Americas to address the low recycling rates of polypropylene in the U.S. and promote circularity in packaging.",
    why_it_matters:
        "Improving the recycling rates of polypropylene is crucial for reducing environmental impact and meeting the growing demand for recycled materials in the packaging industry.",
    big_picture:
        "The packaging industry is under increasing pressure to enhance sustainability and circularity, with regulatory and consumer demands pushing for higher recycled content in products.",
    what_to_watch: [
        "Launch of Nextloopp Americas and its impact on U.S. recycling rates.",
        "Adoption of AI-driven sorting technology in recycling facilities.",
        "Collaborations with local partners to enhance recycling infrastructure.",
        "Progress in obtaining FDA approval for food-grade recycled PP.",
        "Economic and market shifts as recyclers and brand owners adapt to new recycling capabilities.",
    ],
}

function ArticleCard({ data }: { data: ArticleData }) {
    return (
        <Card className="overflow-hidden border-none shadow-lg h-fit">
            <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white">
                <CardTitle className="text-xl md:text-2xl font-bold leading-tight">{data.title}</CardTitle>
                <CardDescription className="text-white/90 text-base mt-2">AI-powered article analysis</CardDescription>
            </CardHeader>

            <CardContent className="p-6 space-y-6">
                {/* Context Section */}
                <div className="flex items-start gap-4 p-4 bg-emerald-50 rounded-lg">
                    <Compass className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                    <p className="text-base">{data.one_sentence_context}</p>
                </div>

                {/* Key Points Section */}
                <div>
                    <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        Key Points
                    </h3>
                    <ul className="space-y-3 pl-6">
                        {data.key_points.map((point, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <div className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5 text-sm">
                                    {index + 1}
                                </div>
                                <span className="text-sm">{point}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <Separator />

                {/* Why It Matters Section */}
                <div>
                    <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
                        <AlertCircle className="h-5 w-5 text-amber-500" />
                        Why It Matters
                    </h3>
                    <p className="pl-7 text-gray-700 text-sm">{data.why_it_matters}</p>
                </div>

                {/* Big Picture Section */}
                <div>
                    <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
                        <Globe className="h-5 w-5 text-blue-600" />
                        Big Picture
                    </h3>
                    <p className="pl-7 text-gray-700 text-sm">{data.big_picture}</p>
                </div>

                {/* What to Watch Section */}
                <div className="bg-gray-50 p-5 rounded-lg">
                    <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                        <Eye className="h-5 w-5 text-purple-600" />
                        What to Watch
                    </h3>
                    <ul className="space-y-3">
                        {data.what_to_watch.map((item, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <ArrowRight className="h-5 w-5 text-purple-500 flex-shrink-0 mt-0.5" />
                                <span className="text-sm">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </CardContent>

            <CardFooter className="bg-gray-50 px-6 py-4 border-t">
                <div className="flex items-center text-sm text-gray-500">
                    <ListChecks className="h-4 w-4 mr-2" />
                    <span>AI Article Analysis Report</span>
                </div>
            </CardFooter>
        </Card>
    )
}

export default function NextlooppInitiative() {
    const [data, setData] = useState<ArticleData>(defaultData)
    const [inputText, setInputText] = useState("")
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const { mutate: generateArticleSummary, isLoading: isGenerating } = useGenerateArticleSummary({
        onFinalData: (result) => {
            if (result) {
                setData(result)
            }
        },
        onStreamData: (data) => {
            if (data) {
                setData({
                    title: data.title ?? "",
                    key_points: data.key_points?.filter((point): point is string => point !== null) ?? [],
                    one_sentence_context: data.one_sentence_context ?? "",
                    why_it_matters: data.why_it_matters ?? "",
                    big_picture: data.big_picture ?? "",
                    what_to_watch: data.what_to_watch?.filter((point): point is string => point !== null) ?? [],
                })
            }
        },
        onError: (err) => {
            setError(err.message || "An error occurred while analyzing the article")
        }
    })

    const handleInputChange = (value: string) => {
        setInputText(value)
        setError("")
    }

    const handleSubmit = async () => {
        if (!inputText.trim()) {
            setError("Please enter an article to analyze")
            return
        }

        setError("")
        try {
            await generateArticleSummary(inputText)
        } catch (err) {
            // Error is handled by onError callback
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && !isGenerating) {
            handleSubmit()
        }
    }

    return (
        <div className="max-w-7xl mx-auto p-4 md:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Input Section */}
                <div className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FileText className="h-5 w-5" />
                                Article Input
                            </CardTitle>
                            <CardDescription>
                                Paste your article text here and press Ctrl+Enter (or click Analyze) to extract key insights
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Textarea
                                placeholder={`Paste your article text here, for example:

"The Nextloopp Initiative, a groundbreaking program led by Nextek Ltd., is making significant strides in addressing one of the most pressing environmental challenges of our time: the recycling of food-grade polypropylene (PP). With over 90% of PP currently ending up in landfills across the United States, the initiative's expansion to the Americas represents a crucial step toward creating a more sustainable packaging ecosystem.

The program leverages cutting-edge AI-driven sorting technology and collaborative innovations to dramatically improve both the quality and efficiency of recycled PP. This technological advancement is particularly significant given the stringent requirements for food-grade materials..."`}
                                value={inputText}
                                onChange={(e) => handleInputChange(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="min-h-[300px] text-sm"
                                disabled={isGenerating}
                            />

                            {error && (
                                <Alert variant="destructive">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}

                            <div className="flex gap-2">
                                <Button onClick={handleSubmit} className="flex-1" disabled={isGenerating}>
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Analyzing...
                                        </>
                                    ) : (
                                        "Analyze Article"
                                    )}
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setInputText("")
                                        setError("")
                                    }}
                                    disabled={isGenerating}
                                >
                                    Clear
                                </Button>
                            </div>

                            <p className="text-xs text-gray-500">
                                Tip: Use Ctrl+Enter (Cmd+Enter on Mac) to quickly analyze your article
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Display Section */}
                <div>
                    <ArticleCard data={data} />
                </div>
            </div>
        </div>
    )
}

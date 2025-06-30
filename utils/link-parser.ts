interface LinkMetadata {
  title: string
  description: string
  image?: string
  domain: string
  url: string
}

export async function fetchLinkMetadata(url: string): Promise<LinkMetadata> {
  try {
    // Ensure URL has protocol
    const fullUrl = url.startsWith("http") ? url : `https://${url}`
    const urlObj = new URL(fullUrl)

    // Try to fetch the page directly first
    let html: string
    try {
      const response = await fetch(fullUrl, {
        mode: "cors",
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; LinkPreview/1.0)",
        },
      })
      html = await response.text()
    } catch (corsError) {
      // If CORS fails, try with a CORS proxy
      const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(fullUrl)}`
      const proxyResponse = await fetch(proxyUrl)
      const proxyData = await proxyResponse.json()
      html = proxyData.contents
    }

    // Parse the HTML to extract metadata
    const parser = new DOMParser()
    const doc = parser.parseFromString(html, "text/html")

    // Extract title
    let title =
      doc.querySelector('meta[property="og:title"]')?.getAttribute("content") ||
      doc.querySelector('meta[name="twitter:title"]')?.getAttribute("content") ||
      doc.querySelector("title")?.textContent ||
      "Untitled"

    // Extract description
    let description =
      doc.querySelector('meta[property="og:description"]')?.getAttribute("content") ||
      doc.querySelector('meta[name="twitter:description"]')?.getAttribute("content") ||
      doc.querySelector('meta[name="description"]')?.getAttribute("content") ||
      "No description available"

    // Extract image
    let image =
      doc.querySelector('meta[property="og:image"]')?.getAttribute("content") ||
      doc.querySelector('meta[name="twitter:image"]')?.getAttribute("content") ||
      doc.querySelector('meta[name="twitter:image:src"]')?.getAttribute("content")

    // Make image URL absolute if it's relative
    if (image && !image.startsWith("http")) {
      image = new URL(image, fullUrl).href
    }

    // Clean up title and description
    title = title.trim().substring(0, 100)
    description = description.trim().substring(0, 200)

    return {
      title,
      description,
      image,
      domain: urlObj.hostname.replace("www.", ""),
      url: fullUrl,
    }
  } catch (error) {
    console.error("Error fetching link metadata:", error)

    // Fallback metadata
    const urlObj = new URL(url.startsWith("http") ? url : `https://${url}`)
    return {
      title: urlObj.hostname.replace("www.", ""),
      description: "Unable to fetch page information",
      domain: urlObj.hostname.replace("www.", ""),
      url: url.startsWith("http") ? url : `https://${url}`,
    }
  }
}

// Popular sites that typically work with CORS or have good metadata
export const SAMPLE_URLS = [
  "https://github.com",
  "https://stackoverflow.com",
  "https://medium.com",
  "https://dev.to",
  "https://vercel.com",
  "https://nextjs.org",
  "https://react.dev",
]

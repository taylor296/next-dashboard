import { cacheLife } from "next/cache"

export default async function RandomPage() {
    'use cache'

    cacheLife({
        stale: 5, // 5 segundos until considered stale
        revalidate: 10, // 10 segundos until revalidated
        // expire: 86400, // 1 day until expired
    })
    const uuid = crypto.randomUUID()
    return <p>Request ID: {uuid}</p>
}
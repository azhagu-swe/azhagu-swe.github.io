import { mdxModules } from "@/.velite/mdx-map"
import { components } from "@/components/mdx-components"

export function CustomMDX({ mdxKey }: { mdxKey: string }) {
    const Component = mdxModules[mdxKey]
    if (!Component) {
        return null
    }

    return (
        <div className="mdx">
            <Component components={components} />
        </div>
    )
}

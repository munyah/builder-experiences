import { Metadata, ResolvingMetadata } from "next";

export const runtime = "edge";

import { builder } from "@builder.io/sdk";
import { RenderBuilderContent } from "../../components/builder";

// Builder Public API Key set in .env file
builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

interface PageProps {
  params: {
    page: string[];
  };
}

export default async function Page(props: PageProps) {
  const { content, builderModelName } = await getTheBuilderContent(props);
  return (
    <>
      {/* Render the Builder page */}
      <RenderBuilderContent content={content} model={builderModelName} />
    </>
  );
}

async function getTheBuilderContent(props: PageProps) {
  const builderModelName = "page";

  const content = await builder
    // Get the page content from Builder with the specified options
    .get(builderModelName, {
      userAttributes: {
        // Use the page path specified in the URL to fetch the content
        urlPath: "/" + (props?.params?.page?.join("/") || ""),
      },
    })
    // Convert the result to a promise
    .toPromise();
  return { content, builderModelName };
}

export async function generateMetadata(props: PageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { content } = await getTheBuilderContent(props);

  return {
    title: content?.data?.title,
    description: content?.data?.description,
    openGraph: {
      title: content?.data?.title,
      description: content?.data?.description,
      images: [content?.data?.image],
    },
  }
};
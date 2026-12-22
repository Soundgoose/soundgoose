import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { dataset, projectId } from "../env";

const imageBuilder = createImageUrlBuilder({
  projectId: projectId || "",
  dataset: dataset || "",
});

export const urlForImage = (
  source: SanityImageSource | { asset?: unknown } | null | undefined,
) => {
  if (
    !source ||
    typeof source !== "object" ||
    !("asset" in source) ||
    !source.asset
  ) {
    return null;
  }
  return imageBuilder
    ?.image(source as SanityImageSource)
    .auto("format")
    .fit("max");
};

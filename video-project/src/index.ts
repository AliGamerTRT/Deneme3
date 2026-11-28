import { registerRoot } from "remotion";
import { RemotionRoot } from "./Root";

// Turkish casing: CSS text-transform:uppercase must map i→İ and ı→I.
// Without lang="tr", Chromium produces dotless "HIÇ / ETTIN / MI" — wrong.
document.documentElement.lang = "tr";

registerRoot(RemotionRoot);

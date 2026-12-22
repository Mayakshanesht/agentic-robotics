import { setDictionary } from "./index";
import { de } from "./de";
import { deBlog } from "./de-blog";

setDictionary({ ...de, ...deBlog });

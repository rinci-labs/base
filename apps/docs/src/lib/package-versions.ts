import formsPkg from "../../../../packages/forms/package.json";
import queryPkg from "../../../../packages/query/package.json";
import uiPkg from "../../../../packages/ui/package.json";
import utilsPkg from "../../../../packages/utils/package.json";

const PACKAGE_VERSIONS = {
  "@rinci-labs/ui": uiPkg.version,
  "@rinci-labs/forms": formsPkg.version,
  "@rinci-labs/query": queryPkg.version,
  "@rinci-labs/utils": utilsPkg.version,
} as const;

function getPackageVersion(name: keyof typeof PACKAGE_VERSIONS) {
  return PACKAGE_VERSIONS[name];
}

export { getPackageVersion, PACKAGE_VERSIONS };

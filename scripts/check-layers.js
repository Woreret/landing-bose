import browserslist from 'browserslist';
import { feature, features } from 'caniuse-lite';

const stats = feature(features['css-cascade-layers']).stats;
const unsupported = browserslist().filter((entry) => {
  const [browser, version] = entry.split(' ');
  const flag = stats[browser]?.[version];
  return !flag?.startsWith('y');
});

if (unsupported.length) {
  console.error('No @layer support in:', unsupported.join(', '));
  process.exit(1);
}
console.log(
  `@layer is supported by all ${browserslist().length} targeted browser versions.`,
);

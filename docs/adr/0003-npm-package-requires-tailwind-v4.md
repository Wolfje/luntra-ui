# The npm package requires Tailwind CSS v4

Apps that install `@wolfje/luntra-ui` must use Tailwind CSS v4. The package ships its theme and class names, and the app's own Tailwind generates the styles. We considered shipping ready-made CSS, which would also serve apps without Tailwind, but it adds a second setup to build and test and makes overriding with Tailwind classes less reliable. It can be added later without breaking anyone.

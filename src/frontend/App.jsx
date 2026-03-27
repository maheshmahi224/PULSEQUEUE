/**
 * frontend/App.jsx
 *
 * Root router — delegates to the existing src/App.tsx.
 * As the project splits into separate builds, this file becomes the
 * merged router that selects patient vs doctor based on auth role.
 */
export { default } from "@/App";

import { mockProperties } from "../data/mockProperties";
import type { Property } from "../types/property";

/**
 * Mock implementation of GET /properties.
 * Replace this function's body with fetch("/properties") when a backend is available.
 * The assessment explicitly says not to build a backend.
 */
export async function getProperties(): Promise<Property[]> {
  await new Promise<void>((resolve) => window.setTimeout(resolve, 350));
  return mockProperties;
}
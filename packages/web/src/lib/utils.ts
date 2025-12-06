import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function isWeb(): boolean {
	if (__PLATFORM__) {
		return __PLATFORM__ == 'web'
	}

	return true;
}
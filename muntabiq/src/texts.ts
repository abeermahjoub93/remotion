/**
 * ALL on-screen strings, grouped per video. Edit wording here only.
 *
 * Rules (checked at render time by <ArabicText>):
 * - Western digits (1, 2, 3), no Arabic-Indic digits, no tatweel (ـ).
 * - Compliance is «الالتزام», never «الامتثال».
 * - GRC = «الحوكمة والمخاطر والالتزام».
 * English words and numbers inside Arabic lines are isolated automatically.
 */

export const texts = {
	Demo: {
		kicker: 'MUNTABIQ',
		title: 'الحوكمة والمخاطر والالتزام',
		subtitle: 'منصة منطبق من SecureLogX',
		/** Test line for mixed Arabic / English / number order. */
		mixedCheck: 'سطر تجريبي: ISO 27001 و NCA ECC 2024',
		endCardLine: 'منصة الحوكمة والمخاطر والالتزام',
	},
} as const;

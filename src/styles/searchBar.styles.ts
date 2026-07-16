import { StyleSheet } from 'react-native';
import { colors, spacing } from './colors';

export const sacherStyles = StyleSheet.create({
	container: {
		padding: spacing.md,
	},
	inputContainer: {
		flexDirection: 'row',
		gap: spacing.md,
	},
	input: {
		flex: 1,
		backgroundColor: colors.cardBackground,
		borderRadius: 12,
		borderWidth: 1,
		borderColor: colors.border,
		padding: spacing.md,
		color: colors.text,
		fontSize: 16,
	},
	button: {
		backgroundColor: colors.primary,
		borderRadius: 12,
		padding: spacing.md,
		paddingHorizontal: spacing.lg,
		justifyContent: 'center',
		alignItems: 'center',
	},
	buttonText: {
		color: colors.cardBackground,
		fontSize: 16,
		fontWeight: '600',
	},
});

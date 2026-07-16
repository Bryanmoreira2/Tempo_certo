import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from './colors';

export const detailsStyles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: colors.background,
	},
	container: {
		flex: 1,
	},
	backButton: {
		padding: spacing.md,
		marginBottom: spacing.md,
	},
	backButtonText: {
		...typography.body,
		color: colors.primary,
	},
	header: {
		padding: spacing.md,
		paddingBottom: spacing.md,
	},
	title: {
		...typography.title,
		color: colors.text,
		textAlign: 'center',
	},
	subtitle: {
		...typography.subtitle,
		textAlign: 'center',
		marginTop: spacing.xs,
		color: colors.textSecondary,
	},
	loadingContainer: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		paddingVertical: spacing.xl * 2,
	},
	loadingText: {
		...typography.body,
		color: colors.textSecondary,
		marginTop: spacing.md,
	},
	erroContanier: {
		padding: spacing.md,
		alignItems: 'center',
	},
	erroText: {
		color: colors.error,
		fontSize: 16,
		textAlign: 'center',
		marginBottom: spacing.md,
	},
	returnButton: {
		backgroundColor: colors.primary,
		borderRadius: 12,
		padding: spacing.md,
		paddingHorizontal: spacing.lg,
		marginTop: spacing.md,
	},
	returnButtonText: {
		color: colors.cardBackground,
		fontSize: 16,
		fontWeight: 600,
	},
});

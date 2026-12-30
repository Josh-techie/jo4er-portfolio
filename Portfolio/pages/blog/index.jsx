import React, { useContext } from "react";
import styled from "styled-components";
import Link from "next/link";
import { SettingsContext } from "@/context/SettingsContext";
import { ContainerTitleSection, TitleSection } from "@/styles/ui";

const Page = styled.main`
	min-height: 100vh;
	width: 100%;
	padding: 120px 24px 80px;
	display: flex;
	align-items: center;
	flex-direction: column;
`;

const Card = styled.section`
	width: min(760px, 100%);
	padding: 32px;
	border: 1px solid ${(props) => props.theme.colors.branding};
	border-radius: 12px;
	background-color: ${(props) => props.theme.colors.backgroundSecondary};
	text-align: center;
`;

const Text = styled.p`
	color: ${(props) => props.theme.colors.body};
	line-height: 1.7;
	margin-bottom: 20px;
`;

const BackLink = styled.a`
	color: ${(props) => props.theme.colors.branding};
	font-weight: 700;
	text-decoration: none;
`;

export default function Blog() {
	const { language } = useContext(SettingsContext);

	return (
		<Page>
			<ContainerTitleSection>
				<TitleSection>{language.navbarMenu.labelBlog}</TitleSection>
			</ContainerTitleSection>
			<Card>
				<Text>Your nested CTF and technical articles will be published here.</Text>
				<Link href="/" passHref legacyBehavior>
					<BackLink>Back to portfolio</BackLink>
				</Link>
			</Card>
		</Page>
	);
}

import React, { useContext } from "react";
import { useMemo } from "react";
import styled from "styled-components";
import { SettingsContext } from "@/context/SettingsContext";
import { thesisByLanguage } from "@/data/thesis";
import { ContainerTitleSection, TitleSection } from "@/styles/ui";

const Section = styled.section`
	width: 100%;
	padding: 60px 24px;
	display: flex;
	align-items: center;
	flex-direction: column;
`;

const Card = styled.article`
	position: relative;
	width: min(860px, 100%);
	padding: 32px;
	border: 1px solid ${(props) => props.theme.name === "light" ? "rgba(54, 47, 47, 0.18)" : "rgba(255, 255, 255, 0.1)"};
	border-radius: 24px;
	background: ${(props) => props.theme.name === "light" ? "#D3D3D3" : "rgba(255, 255, 255, 0.02)"};
	backdrop-filter: blur(12px);
	-webkit-backdrop-filter: blur(12px);
	box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
	transition: all 0.5s ease;
	overflow: hidden;

	&:hover {
		border-color: ${(props) => props.theme.name === "light" ? "rgba(54, 47, 47, 0.3)" : `${props.theme.colors.branding}80`};
		box-shadow: ${(props) =>
			props.theme.name === "light"
				? "0 25px 50px -12px rgba(54, 47, 47, 0.15), 0 0 20px rgba(54, 47, 47, 0.12)"
				: "0 25px 50px -12px rgba(0, 200, 52, 0.25), 0 0 20px rgba(0, 200, 52, 0.16), 0 0 35px rgba(0, 200, 52, 0.08)"};
		transform: translateY(-2px);
	}

	@media (max-width: 900px) {
		padding: 24px;
	}
`;

const CardContent = styled.div`
	position: relative;
	z-index: 1;
`;

const HoverOverlay = styled.div`
	position: absolute;
	inset: 0;
	border-radius: 24px;
	background: linear-gradient(
		135deg,
		${(props) => props.theme.colors.branding}33,
		transparent,
		${(props) => props.theme.colors.branding}22
	);
	opacity: 0;
	transition: opacity 0.5s ease;
	pointer-events: none;

	${Card}:hover & {
		opacity: 1;
	}
`;

const CardHeader = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: 16px;
	margin-bottom: 14px;
`;

const Metadata = styled.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
	padding: 8px 14px;
	border-radius: 999px;
	background-color: ${(props) => props.theme.colors.branding};
	color: ${(props) => (props.theme.name === "dark" ? "#000" : "#fff")};
	font-size: ${(props) => props.theme.fontSizes.md};
	font-weight: 800;
	white-space: nowrap;
`;

const PublicationTitle = styled.h3`
	color: ${(props) => (props.theme.name === "light" ? "#2b2b2b" : props.theme.colors.title)};
	font-size: 24px;
	line-height: 1.25;
	flex: 1;

	@media (max-width: 900px) {
		font-size: 20px;
	}
`;

const Summary = styled.p`
	color: ${(props) => props.theme.colors.body};
	line-height: 1.7;
	margin-bottom: 20px;
`;

const CardFooter = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 16px;

	@media (max-width: 600px) {
		align-items: flex-start;
		flex-direction: column;
	}
`;

const Keywords = styled.div`
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
`;

const Keyword = styled.span`
	padding: 6px 10px;
	border: 1px solid ${(props) => props.theme.name === "light" ? "rgba(54, 47, 47, 0.35)" : "rgba(255, 255, 255, 0.24)"};
	border-radius: 999px;
	color: ${(props) => props.theme.colors.branding};
	font-size: ${(props) => props.theme.fontSizes.xs};
	font-weight: 700;
	cursor: default;
	transition: all 0.25s ease;

	&:hover {
		border-color: ${(props) => props.theme.colors.branding};
		background-color: ${(props) => props.theme.colors.branding};
		color: ${(props) => (props.theme.name === "dark" ? "#000" : "#fff")};
		transform: translateY(-2px) scale(1.03);
		box-shadow: 0 6px 16px ${(props) => props.theme.colors.branding}55;
	}
`;

const ReadButton = styled.a`
	display: inline-block;
	flex-shrink: 0;
	padding: 10px 16px;
	border: 1px solid ${(props) => props.theme.colors.branding};
	border-radius: 6px;
	color: ${(props) => props.theme.colors.branding};
	font-weight: 800;
	text-decoration: none;
	transition: all 0.2s ease;

	&:hover,
	&:focus-visible {
		background-color: ${(props) => props.theme.colors.branding};
		color: ${(props) => props.theme.colors.background};
	}
`;

export default function PublicationsSection() {
	const { language } = useContext(SettingsContext);
	const thesis = useMemo(() => {
		return thesisByLanguage?.[language?.id] || thesisByLanguage?.enuk;
	}, [language]);

	return (
		<Section id="section-publications">
			<ContainerTitleSection>
				<TitleSection>{thesis.title}</TitleSection>
			</ContainerTitleSection>
			<Card>
				<HoverOverlay />
				<CardContent>
					<CardHeader>
						<Metadata>{thesis.year}</Metadata>
						<PublicationTitle>{thesis.name}</PublicationTitle>
					</CardHeader>
					<Summary>{thesis.summary}</Summary>
					<CardFooter>
						<Keywords>
							{thesis.keywords.map((keyword) => (
								<Keyword key={keyword}>{keyword}</Keyword>
							))}
						</Keywords>
						{thesis.pdf ? (
							<ReadButton href={thesis.pdf} target="_blank" rel="noopener noreferrer">
								{thesis.readPdf}
							</ReadButton>
						) : (
							<ReadButton as="span" aria-disabled="true">
								{thesis.readPdf}
							</ReadButton>
						)}
					</CardFooter>
				</CardContent>
			</Card>
		</Section>
	);
}

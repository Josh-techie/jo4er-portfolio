import React, { useContext, useEffect, useState } from "react";

//Third part librarys
import Link from "next/link";
import styled from "styled-components";
import { Fade } from "react-awesome-reveal";

//Custom components
import SwitchThemeButton from "@/components/SwitchThemeButton";
import LanguageDropdown from "@/components/LanguageDropdown";
import { scrollToSection } from "./SmoothScroll";

//Contexto
import { SettingsContext } from "@/context/SettingsContext";

const Main = styled.main`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: column;
	width: 100%;
	background-color: ${(props) => props.theme.colors.backgroundPage};
`;

const ContainerPage = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: column;
	width: 100%;
`;

const HeaderContainer = styled.header`
	display: flex;
	align-items: center;
	justify-content: space-around;
	width: 100%;
	height: 64px;
	position: fixed;
	top: 0;
	z-index: 3;
	background-color: ${(props) =>
		props.isScrolled ? (props.theme.name === "dark" ? "rgba(22, 22, 22, 0.82)" : "rgba(238, 238, 238, 0.82)") : "transparent"};
	backdrop-filter: saturate(180%) blur(30px);
	-webkit-backdrop-filter: saturate(180%) blur(30px);
	border-bottom: 1px solid ${(props) => (props.isScrolled ? `${props.theme.colors.branding}33` : "transparent")};
	transition: background-color 0.25s ease, border-color 0.25s ease;

	@media (max-width: 1100px) {
		justify-content: space-between;
	}
`;

const LogoContainer = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;

	&:hover {
		cursor: pointer;
		opacity: 0.8;
	}

	@media (max-width: 1100px) {
		margin-left: 30px;
	}
`;

const LogoText = styled.h3`
	color: ${(props) => props.theme.colors.title};
	font-weight: 700;
	font-size: 30px;

	@media (max-width: 900px) {
		font-size: ${(props) => props.theme.fontSizes.xl};
	}
`;

const CaracteresLogo = styled.span`
	color: ${(props) => props.theme.colors.branding};
	font-weight: 700;
`;

const NavbarOptionContainer = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;

	@media (max-width: 1100px) {
		display: none;
	}
`;

const SwitchMenuContainer = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 20px;

	@media (min-width: 1101px) {
		display: none;
	}
`;

const ControlsContainer = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 20px;
	margin-left: 15px;

	@media (max-width: 900px) {
		gap: 10px;
		margin-left: 10px;
	}

	@media (max-width: 1100px) {
		gap: 5px;
		margin-left: 5px;
	}
`;

const NavbarOption = styled.h4`
	color: ${(props) => props.theme.colors.title};
	font-weight: 800;
	margin-left: 5px;
	margin-right: 5px;
	text-decoration: none;
	border-bottom: 4px solid transparent;
	transition: all 0.3s ease;
	position: relative;

	&::before {
		content: "";
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 2px;
		background-color: ${(props) => props.theme.colors.branding};
		transform-origin: bottom right;
		transform: scaleX(0);
		transition: transform 0.5s ease;
	}

	&:hover::before {
		transform-origin: bottom left;
		transform: scaleX(1);
	}

	&:hover {
		cursor: pointer;
		color: ${(props) => props.theme.colors.branding};
		//border-bottom: 4px solid ${(props) => props.theme.colors.branding};
	}

	@media (max-width: 1400px) {
		font-size: ${(props) => props.theme.fontSizes.md};
	}

	@media (max-width: 1200px) {
		font-size: ${(props) => props.theme.fontSizes.sm};
	}

	@media (max-width: 900px) {
		font-size: ${(props) => props.theme.fontSizes.xs};
	}
`;


const SideBarTheme = styled.aside`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: column;
	width: 60px;
	height: 100vh;
	position: fixed;
	left: 0;

	@media (max-width: 1100px) {
		display: none;
	}
`;

export default function LayoutTemplate({ children }) {
	const { language } = useContext(SettingsContext);
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 20);
		handleScroll();
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<>
			<HeaderContainer isScrolled={isScrolled}>
				<Fade direction="down" delay={100} duration={200}>
					<Link style={{ textDecoration: "none" }} href="/" passHref>
						<LogoContainer>
							<LogoText>
								<CaracteresLogo>&lt;</CaracteresLogo>jo4er <CaracteresLogo>/&gt;</CaracteresLogo>
							</LogoText>
						</LogoContainer>
					</Link>
				</Fade>

				<NavbarOptionContainer>
					<Fade direction="down" delay={300} duration={200}>
						<a style={{ textDecoration: "none" }} href="/#section-a-propos" onClick={scrollToSection}>
							<NavbarOption>{language.navbarMenu.labelAboutMe}</NavbarOption>
						</a>
					</Fade>
					<Fade direction="down" delay={400} duration={200}>
						<a style={{ textDecoration: "none" }} href="/#section-portifolio" onClick={scrollToSection}>
							<NavbarOption>{language.navbarMenu.labelPortifolio}</NavbarOption>
						</a>
					</Fade>
					<Fade direction="down" delay={500} duration={200}>
						<a style={{ textDecoration: "none" }} href="/#section-experience" onClick={scrollToSection}>
							<NavbarOption>{language.navbarMenu.labelExperience}</NavbarOption>
						</a>
					</Fade>
					<Fade direction="down" delay={600} duration={200}>
						<a style={{ textDecoration: "none" }} href="/#section-certificates" onClick={scrollToSection}>
							<NavbarOption>{language.navbarMenu.labelCertificates}</NavbarOption>
						</a>
					</Fade>
					<Fade direction="down" delay={700} duration={200}>
						<a style={{ textDecoration: "none" }} href="/#section-publications" onClick={scrollToSection}>
							<NavbarOption>{language.navbarMenu.labelPublications}</NavbarOption>
						</a>
					</Fade>
					<Fade direction="down" delay={800} duration={200}>
						<Link style={{ textDecoration: "none" }} href="/blog" target="_blank" rel="noopener noreferrer">
							<NavbarOption>{language.navbarMenu.labelBlog}</NavbarOption>
						</Link>
					</Fade>
					<Fade direction="down" delay={900} duration={200}>
						<ControlsContainer>
							<LanguageDropdown />
							<SwitchThemeButton />
						</ControlsContainer>
					</Fade>
				</NavbarOptionContainer>

				<SwitchMenuContainer>
					<LanguageDropdown />
					<SwitchThemeButton />
				</SwitchMenuContainer>
			</HeaderContainer>
			<Fade direction="left">
				<SideBarTheme>{/* <ThemeButtons /> */}</SideBarTheme>
			</Fade>

			<Main>
				<ContainerPage>{children}</ContainerPage>
			</Main>
		</>
	);
}

import React, { useEffect } from "react";

//Pages
import AProposDeMoiPage from "../pages/a-propos";
import PortfolioPage from "../pages/portfolio";
import ExperiencePage from "../pages/experience";
import CertificatesPage from "../pages/certificates";
import PublicationsSection from "@/components/PublicationsSection";
import HomePage from "../pages/homepage";
//Components
import ServicesOffer from "@/components/ServicesOffer";
import FooterPage from "@/components/FooterPage";

export default function Index() {
	useEffect(() => {
		if (!window.location.hash) {
			return;
		}

		const timer = window.setTimeout(() => {
			document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth" });
		}, 300);

		return () => window.clearTimeout(timer);
	}, []);

	return (
		<>
			<HomePage />
			<ServicesOffer />
			<AProposDeMoiPage />
			<PortfolioPage />
			<ExperiencePage />
			<CertificatesPage />
			<PublicationsSection />
			<FooterPage />
		</>
	);
}

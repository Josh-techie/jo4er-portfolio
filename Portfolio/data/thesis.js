const sharedThesis = {
	year: "2026",
	institution: "ESILV",
	pdf: "/thesis/Msc_Thesis.pdf",
	keywords: ["EDR", "AWS", "DECIDER", "Wazuh", "MITRE ATT&CK"],
	thesisTitle: "Benchmarking of Commercial and Open-Source EDR Platforms in an AWS Cloud Lab Environment",
};

export const thesisByLanguage = {
	enuk: {
		...sharedThesis,
		title: "PUBLICATIONS",
		name: sharedThesis.thesisTitle,
		summary: "An empirical comparison of CrowdStrike Falcon, SentinelOne, Wazuh, and OpenEDR in an isolated AWS lab using the seven-dimension DECIDER scoring model. The findings highlight the trade-off between recurring commercial licensing costs and the engineering effort required to run open-source platforms.",
		readPdf: "READ PDF",
	},
	frfr: {
		...sharedThesis,
		title: "PUBLICATIONS",
		name: "Évaluation comparative de plateformes EDR commerciales et open source dans un laboratoire cloud AWS",
		summary: "Une comparaison empirique de CrowdStrike Falcon, SentinelOne, Wazuh et OpenEDR dans un laboratoire AWS isolé à l'aide du modèle de notation DECIDER à sept dimensions. Les résultats mettent en évidence le compromis entre les coûts de licence commerciaux et l'effort d'ingénierie requis par les solutions open source.",
		readPdf: "LIRE LE PDF",
	},
	eses: {
		...sharedThesis,
		title: "PUBLICACIONES",
		name: sharedThesis.thesisTitle,
		summary: "Una comparación empírica de CrowdStrike Falcon, SentinelOne, Wazuh y OpenEDR en un laboratorio aislado de AWS mediante el modelo de evaluación DECIDER de siete dimensiones. Los resultados destacan el equilibrio entre los costes de licencia comercial y el esfuerzo de ingeniería necesario para operar plataformas de código abierto.",
		readPdf: "LEER PDF",
	},
	itit: {
		...sharedThesis,
		title: "PUBBLICAZIONI",
		name: sharedThesis.thesisTitle,
		summary: "Un confronto empirico tra CrowdStrike Falcon, SentinelOne, Wazuh e OpenEDR in un laboratorio AWS isolato tramite il modello di valutazione DECIDER a sette dimensioni. I risultati evidenziano il compromesso tra i costi di licenza commerciale e lo sforzo ingegneristico richiesto dalle piattaforme open source.",
		readPdf: "LEGGI PDF",
	},
	dede: {
		...sharedThesis,
		title: "PUBLIKATIONEN",
		name: sharedThesis.thesisTitle,
		summary: "Ein empirischer Vergleich von CrowdStrike Falcon, SentinelOne, Wazuh und OpenEDR in einem isolierten AWS-Labor mithilfe des siebendimensionalen DECIDER-Bewertungsmodells. Die Ergebnisse zeigen den Zielkonflikt zwischen laufenden kommerziellen Lizenzkosten und dem technischen Aufwand für Open-Source-Plattformen.",
		readPdf: "PDF LESEN",
	},
	svse: {
		...sharedThesis,
		title: "PUBLIKATIONER",
		name: sharedThesis.thesisTitle,
		summary: "En empirisk jämförelse av CrowdStrike Falcon, SentinelOne, Wazuh och OpenEDR i ett isolerat AWS-labb med hjälp av den sjudimensionella bedömningsmodellen DECIDER. Resultaten belyser avvägningen mellan återkommande kommersiella licenskostnader och det ingenjörsarbete som krävs för öppen källkod.",
		readPdf: "LÄS PDF",
	},
	fifi: {
		...sharedThesis,
		title: "JULKAISUT",
		name: sharedThesis.thesisTitle,
		summary: "Empiirinen vertailu CrowdStrike Falcon-, SentinelOne-, Wazuh- ja OpenEDR-alustoista eristetyssä AWS-laboratoriossa seitsemänulotteisen DECIDER-pisteytysmallin avulla. Tulokset tuovat esiin tasapainon toistuvien kaupallisten lisenssikustannusten ja avoimen lähdekoodin alustojen ylläpidon edellyttämän työmäärän välillä.",
		readPdf: "LUE PDF",
	},
};

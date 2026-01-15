const crimeSections = [
    {
      id: 1,
      title: "WOMEN / CHILDREN RELATED CRIME",
      image: "/assets/women-children.webp",
      buttons: [
        { text: "Register Anonymously", route: "/report-anonymous" },
        { text: "Register & Track", route: "/report-track" },
      ],
    },
    {
      id: 2,
      title: "FINANCIAL FRAUD",
      image: "/assets/financial-fraud.jpg",
      buttons: [
        { text: "Register a Complaint", route: "/report-financial" },
      ],
    },
    {
      id: 3,
      title: "OTHER CYBER CRIME",
      image: "/assets/other-cyber.jpg",
      buttons: [
        { text: "Register a Complaint", route: "/report-cyber" },
      ],
    },
  ];
  
  export default crimeSections;
  
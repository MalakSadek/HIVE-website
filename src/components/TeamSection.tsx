import Image from "next/image";
import type { CSSProperties } from "react";
import { Container } from "./Container";
import { PastMembersToggle } from "./PastMembersToggle";

type Person = {
  name: string;
  role: string;
  imageSrc?: string;
  url?: string;
};

type Institution = {
  src: string;
  alt: string;
  url: string;
  sizeClass?: string;
  imageStyle?: CSSProperties;
  imageClassName?: string;
};

const teamMembers: Person[] = [
  {
    name: "Dr. Malak Sadek",
    role: "Lab Director & PI",
    imageSrc: "/img/malak.jpg",
    url: "https://www.chia.cam.ac.uk/team/malak-sadek",
  },
  {
    name: "Dr. Imane Chafi",
    role: "Postdoctoral Researcher & Lab Manager",
    imageSrc: "/img/imane-chafi.jpg",
    url: "https://www.imanechafi.com/",
  },
];

const visitingResearchers: Person[] = [
  {
    name: "Dmytro Zhuk",
    role: "University of Vienna",
    imageSrc: "/img/dmytro.jpg",
    url: "https://www.linkedin.com/in/dmytro-zhuk/?locale=de",
  },
  {
    name: "Sara Singergy",
    role: "American University in Cairo",
    imageSrc: "/img/sara-singergy.jpeg",
    url: "https://www.linkedin.com/in/sara-elsingergy/",
  },
  {
    name: "Eshan Varma",
    role: "Cornell University, Accenture",
    imageSrc: "/img/eshan-varma.jpeg",
    url: "https://www.linkedin.com/in/eshanv/",
  },
  {
    name: "Yihang Zhao",
    role: "King's College London",
    imageSrc: "/img/yihang-zhao.jpg",
    url: "https://www.kcl.ac.uk/people/yihang-zhao",
  },
  {
    name: "Haonan Ke",
    role: "Technical University of Munich",
    imageSrc: "/img/haonan-ke.jpg",
    url: "https://www.linkedin.com/in/haonan-ke/",
  },
  {
    name: "Yuying Tang",
    role: "HKUST, Imperial College London, UAL",
    imageSrc: "/img/yuying-tang.jpg",
    url: "https://madeby-yuyingtang.github.io/",
  },
  {
    name: "Darakhshan Nazir",
    role: "Bentley University, Fulbright Scholar",
    imageSrc: "/img/darakhshan-nazir.jpg",
    url: "https://app.favikon.com/public/profile/darakhshan-nazir-674621260d30324b025f6d7e/",
  },
];

const currentStudents: Person[] = [
  {
    name: "Hana Ahmed-Mahmoud",
    role: "MPhil Student",
    imageSrc: "/img/hana-ahmed-mahmoud.jpg",
    url: "https://www.linkedin.com/in/hana-ahmed-mahmoud/",
  },
  {
    name: "Kai Antar",
    role: "MPhil Student",
    imageSrc: "/img/kai-antar.jpg",
    url: "https://www.linkedin.com/in/kai-antar/",
  },
  {
    name: "Ishita Sarraf",
    role: "MPhil Student",
    imageSrc: "/img/ishita-sarraf.jpg",
    url: "https://www.linkedin.com/in/ishita-sarraf?originalSubdomain=uk",
  },
  {
    name: "Emmanuel Peruzzi",
    role: "MPhil Student",
    imageSrc: "/img/emmanuel-peruzzi.jpg",
    url: "https://www.linkedin.com/in/emanuel-peruzzi/",
  },
  {
    name: "Yan Zhang",
    role: "MPhil Student",
    imageSrc: "/img/yan-zhang.jpg",
    url: "https://www.linkedin.com/in/%E5%B2%A9-%E5%BC%A0-047bb0257/",
  },
  {
    name: "Saf Greenwood",
    role: "MPhil Student",
    imageSrc: "/img/saf-greenwood.jpg",
    url: "https://www.linkedin.com/in/saf-greenwood/",
  },
];

const collaborators: Person[] = [
  {
    name: "Dr. Céline Mougenot",
    role: "Associate Professor in Human-Centred Design and Innovation, Imperial College London",
    imageSrc: "/img/celine.jpg",
    url: "https://profiles.imperial.ac.uk/c.mougenot",
  },
  {
    name: "Prof. Rafael A. Calvo",
    role: "Professor in Design Engineering, Imperial College London",
    imageSrc: "/img/rafa.jpg",
    url: "https://www.linkedin.com/in/rafael-a-calvo/",
  },
  {
    name: "Dr.-Ing. Edyta Bogucka",
    role: "Senior Research Scientist, Nokia Bell Labs",
    imageSrc: "/img/Edyta.jpg",
    url: "https://www.linkedin.com/in/epbogucka/?originalSubdomain=uk",
  },
  {
    name: "Dr. Willem van der Maden",
    role: "Postdoctoral Researcher in Human-Centered AI Evaluation & Design, ITU Copenhagen",
    imageSrc: "/img/willem.jpg",
    url: "https://www.linkedin.com/in/wlavandermaden/",
  },
  {
    name: "Dr. Smit Desai",
    role: "Assistant Professor at the College of Arts, Media and Design, Northeastern University",
    imageSrc: "/img/smit.jpg",
    url: "https://www.linkedin.com/in/smit-desai-6b54bb83/",
  },
  {
    name: "Dr. Minja Axelsson",
    role: "Assistant Professor, Heriot-Watt University",
    imageSrc: "/img/minja.jpg",
    url: "https://www.linkedin.com/in/minjaaxelsson/",
  },
  {
    name: "Echo Wan",
    role: "Doctoral Student, Imperial College London & Patient Engagement Coordinator for Data Science Projects, Royal Marsden",
    imageSrc: "/img/echo.jpg",
    url: "https://www.linkedin.com/in/echowan/",
  },
];

const guestSpeakers: Person[] = [
  {
    name: "Adam Jaamour",
    role: "Lead AI Engineer at CausaLens",
    imageSrc: "/img/adam.jpg",
    url: "https://www.linkedin.com/in/adamjaamour/",
  },
  {
    name: "Babs Khalidson",
    role: "ML Engineer at Amazon AWS",
    imageSrc: "/img/babs.jpg",
    url: "https://www.linkedin.com/in/babskhalidson/",
  },
  {
    name: "Callum Macpherson",
    role: "Senior AI Engineer at Strava",
    imageSrc: "/img/callum.jpg",
    url: "https://www.linkedin.com/in/callumjmac/",
  },
  {
    name: "Diana Canghizer",
    role: "Doctoral Researcher at Imperial College London",
    imageSrc: "/img/diana.jpg",
    url: "https://www.linkedin.com/in/dianacanghizer/",
  },
  {
    name: "Dr. Shyam Krishna",
    role: "Research Lead at RAND Europe and UNESCO",
    imageSrc: "/img/shyam.jpg",
    url: "https://www.linkedin.com/in/shyamkrishna/",
  },
  {
    name: "Hind Arekat",
    role: "Design Consultant at IBM",
    imageSrc: "/img/hind.jpg",
    url: "https://www.linkedin.com/in/hind-arekat-7615941b7/",
  },
];

const previousMembers: Person[] = [
  {
    name: "Dr. Uta Hinrichs",
    role: "Associate Professor in Data Visualisation, Institute of Language, Cognition and Computation, University of Edinburgh",
    imageSrc: "/img/Uta.jpg",
    url: "https://www.research.ed.ac.uk/en/persons/uta-hinrichs/",
  },
  {
    name: "Dr. Loraine Clarke",
    role: "Design Researcher & Lecturer, University of St Andrews",
    imageSrc: "/img/loraine.jpg",
    url: "https://www.st-andrews.ac.uk/computer-science/people/lec24/",
  },
  {
    name: "Dr. Emma Kallina",
    role: "Postdoctoral Researcher, Research Center for Trustworthy Data Science and Security",
    imageSrc: "/img/emma.jpg",
    url: "https://www.linkedin.com/in/emma-kallina/?originalSubdomain=uk",
  },
  {
    name: "Ziwen Zhu",
    role: "Visiting Researcher (Northumbria University)",
    imageSrc: "/img/ziwen-zhu.jpg",
    url: "https://www.ziwendesign.com/",
  },
  {
    name: "Dr. Dorian Peters",
    role: "Assistant Professor in Ethical Design, Leverhulme Centre for the Future of Intelligence",
    imageSrc: "/img/dorian.jpg",
    url: "https://www.lcfi.ac.uk/people/dorian-peters",
  },
];

const previousStudents: Person[] = [
  {
    name: "Qian Shu (Helen) Wang",
    role: "Currently: PhD Candidate at the Hong Kong University of Science and Technology",
    imageSrc: "/img/helen.jpg",
    url: "https://www.linkedin.com/in/helen-wang-cambridge/",
  },
  {
    name: "Afifah Kashif",
    role: "Currently: Visiting Researcher at Stanford University",
    imageSrc: "/img/afifah.JPG",
    url: "https://www.linkedin.com/in/afifah-k/",
  },
  {
    name: "Amirat Abdulsalam",
    role: "Currently: Research Fellow at the Global Center on AI Governance, and Research Assistant at the Digital Education Futures Initiative.",
    imageSrc: "/img/amirat.jpg",
    url: "https://www.mastercardfoundation.fund.cam.ac.uk/staff/amirat-abdulsalam",
  },
  {
    name: "Anshul Sinha",
    role: "Currently: Analyst, Macro & Quantitative Strategy at Goldman Sachs",
    imageSrc: "/img/anshul.jpg",
    url: "https://www.linkedin.com/in/anshulkks/",
  },
  {
    name: "Qingfeng Huang",
    role: "MPhil Student",
    imageSrc: "/img/qingfeng.jpg",
    url: "https://www.linkedin.com/in/qingfeng-huang/",
  },
  {
    name: "Sydney Nguyen",
    role: "MPhil Student",
    imageSrc: "/img/sydney.jpg",
    url: "https://www.linkedin.com/in/sydney-nguyen-7329441b1/",
  },
  {
    name: "Isabelle Kohout",
    role: "MPhil Student",
    imageSrc: "/img/isabelle.jpg",
    url: "https://www.linkedin.com/in/isabellekohout/",
  },
];

const collaboratorInstitutions: Institution[] = [
  { src: "/img/imperial.png", alt: "Imperial College London", url: "https://www.imperial.ac.uk/" },
  { src: "/img/cfi.png", alt: "Leverhulme Centre for the Future of Intelligence", url: "https://www.lcfi.ac.uk/" },
  { src: "/img/nokia.png", alt: "Nokia Bell Labs", url: "https://www.nokia.com/bell-labs/" },
  {
    src: "/img/st-andrews.png",
    alt: "University of St Andrews",
    sizeClass: "w-60 md:w-76 lg:w-84 h-20 md:h-24 lg:h-28",
    url: "https://www.st-andrews.ac.uk/",
  },
  {
    src: "/img/edinburgh.png",
    alt: "The University of Edinburgh",
    sizeClass: "w-60 md:w-76 lg:w-84 h-20 md:h-24 lg:h-28",
    url: "https://www.ed.ac.uk/",
  },
  {
    src: "/img/delft.png",
    alt: "Delft University of Technology (TU Delft)",
    url: "https://www.tudelft.nl/en/",
    imageClassName: "-translate-y-3",
  },
  { src: "/img/copenhagen.jpg", alt: "IT University of Copenhagen (ITU)", url: "https://en.itu.dk/" },
  {
    src: "/img/chai.jpg",
    alt: "Conversational Human-AI Interactions Lab, Northeastern University",
    sizeClass: "w-56 md:w-64 lg:w-72 h-24 md:h-28 lg:h-32",
    url: "https://chai-nu.notion.site/home-site",
  },
  {
    src: "/img/at.png",
    alt: "Alan Turing Institute",
    url: "https://www.turing.ac.uk/",
    sizeClass: "w-44 md:w-52 h-16 md:h-20 lg:h-24",
  },
  {
    src: "/img/northumbria-logo.png",
    alt: "Northumbria University Newcastle",
    url: "https://www.northumbria.ac.uk/",
  },
  {
    src: "/img/auc-logo.png",
    alt: "The American University in Cairo",
    url: "https://www.aucegypt.edu/",
  },
  {
    src: "/img/heriot-watt-logo.png",
    alt: "Heriot-Watt University",
    url: "https://www.hw.ac.uk/",
  },
];

const surname = (person: Person) => person.name.trim().split(" ").pop() ?? "";

const bySurname = (people: Person[]) =>
  [...people].sort(
    (a, b) =>
      surname(a).localeCompare(surname(b)) || a.name.localeCompare(b.name)
  );

export function TeamSection() {
  const mdColumns = 3;
  const lastTeamIndex = teamMembers.length - 1;
  const teamRemainder = teamMembers.length % mdColumns;


  const mdPlacementClass = (
    remainder: number,
    index: number,
    lastIndex: number
  ) =>
    remainder === 1 && index === lastIndex
      ? "md:col-start-3"
      : remainder === 2 && index === lastIndex - 1
        ? "md:col-start-2"
        : remainder === 2 && index === lastIndex
          ? "md:col-start-4"
          : undefined;

  const renderPerson = (
    person: Person,
    index: number,
    mdPlacementClass?: string
  ) => {
    const hexagon = person.url ? (
      <a
        href={person.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative w-28 h-24 sm:w-36 sm:h-32 md:w-40 md:h-36 lg:w-44 lg:h-40 overflow-hidden bg-hiveGray hexagon mb-3 text-hiveDark hover:text-hiveGold hover:opacity-95"
        aria-label={`Open LinkedIn profile for ${person.name}`}
      >
        {person.imageSrc ? (
          <Image
            src={person.imageSrc}
            alt={person.name}
            fill
            sizes="(max-width: 639px) 112px, (max-width: 1024px) 40vw, 176px"
            className="object-cover"
            style={{ objectPosition: "50% 30%" }}
            priority={index < 2}
          />
        ) : null}

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full z-10 pointer-events-none"
        >
          <polygon
            points="25,0 75,0 100,50 75,100 25,100 0,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </a>
    ) : (
      <div
        className="relative w-28 h-24 sm:w-36 sm:h-32 md:w-40 md:h-36 lg:w-44 lg:h-40 overflow-hidden bg-hiveGray hexagon mb-3"
        aria-hidden="true"
      >
        {person.imageSrc ? (
          <Image
            src={person.imageSrc}
            alt={person.name}
            fill
            sizes="(max-width: 639px) 112px, (max-width: 1024px) 40vw, 176px"
            className="object-cover"
            style={{ objectPosition: "50% 30%" }}
            priority={index < 2}
          />
        ) : null}

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full z-10 pointer-events-none"
        >
          <polygon
            points="25,0 75,0 100,50 75,100 25,100 0,50"
            fill="none"
            stroke="#000"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    );

    return (
      <div
        key={index}
        className={`md:col-span-2${mdPlacementClass ? ` ${mdPlacementClass}` : ""}`}
      >
        <div className="flex flex-col items-center text-center">
          {hexagon}

          <div className="text-sm md:text-base font-medium text-hiveDark">
            {person.name}
          </div>

          <div className="text-xs md:text-sm font-normal text-gray-700">
            {person.role.startsWith("Currently:") ? (
              <>
                <strong>Currently:</strong>
                {person.role.slice("Currently:".length)}
              </>
            ) : (
              person.role
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderRole = (role: string) =>
    role.startsWith("Currently:") ? (
      <>
        <strong>Currently:</strong>
        {role.slice("Currently:".length)}
      </>
    ) : (
      role
    );

  const renderCompactPerson = (person: Person) => {
    const content = (
      <>
        <span className="relative block shrink-0 w-16 h-14 md:w-20 md:h-[4.375rem] overflow-hidden bg-hiveGray hexagon">
          {person.imageSrc ? (
            <Image
              src={person.imageSrc}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
              style={{ objectPosition: "50% 30%" }}
            />
          ) : null}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full z-10 pointer-events-none text-hiveDark transition-colors group-hover:text-hiveGold"
          >
            <polygon
              points="25,0 75,0 100,50 75,100 25,100 0,50"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </span>

        <span className="min-w-0">
          <span className="block text-sm md:text-base font-medium leading-snug text-hiveDark transition-colors group-hover:text-hiveGold">
            {person.name}
          </span>
          <span className="block text-xs md:text-sm leading-snug text-gray-700">
            {renderRole(person.role)}
          </span>
        </span>
      </>
    );

    const rowClassName = "group flex items-center gap-3 sm:gap-4 lg:gap-3";

    return (
      <li key={person.name}>
        {person.url ? (
          <a
            href={person.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${rowClassName} rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30`}
          >
            {content}
          </a>
        ) : (
          <div className={rowClassName}>{content}</div>
        )}
      </li>
    );
  };

  const compactTwoColumnList = "grid grid-cols-1 gap-y-5 md:grid-cols-2 md:gap-x-12";
  const compactThreeColumnList =
    "grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-4";
  const compactColumnHeading =
    "mb-6 border-b-2 border-hiveGold pb-2 text-xl md:text-2xl font-normal tracking-tight text-hiveDark";

  return (
    <section id="team" className="bg-white pt-8 pb-8 md:pb-10">
      <Container>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-hiveDark mb-10 text-center">
          Team
        </h2>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-10 md:grid-cols-6 mb-14">
          {(teamMembers.length ? teamMembers : new Array(3).fill(null)).map(
            (person, index) =>
              renderPerson(
                (person ?? { name: "", role: "" }),
                index,
                mdPlacementClass(teamRemainder, index, lastTeamIndex)
            )
          )}
        </div>

        <div className="mb-12">
          <h3 className={compactColumnHeading}>Current Students</h3>
          {currentStudents.length ? (
            <ul className={compactThreeColumnList}>
              {bySurname(currentStudents).map(renderCompactPerson)}
            </ul>
          ) : (
            <p className="text-sm text-gray-700">
              No current students are listed yet.
            </p>
          )}
        </div>

        <div className="mb-16">
          <h3 className={compactColumnHeading}>Current Visiting Researchers</h3>
          <ul className={compactThreeColumnList}>
            {bySurname(visitingResearchers).map(renderCompactPerson)}
          </ul>
        </div>

        <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-hiveDark mb-10 text-center">
          Collaborators
        </h3>

        <ul className={compactTwoColumnList}>
              {collaborators.map(renderCompactPerson)}
            </ul>

        <div className="mt-12">
          <div className="grid grid-cols-2 items-center justify-items-center gap-x-6 gap-y-8 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-12 xl:hidden">
            {collaboratorInstitutions.map((institution) => (
              <a
                key={institution.src}
                href={institution.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative block shrink-0 max-w-full ${institution.sizeClass ?? "h-12 md:h-14 lg:h-16 w-44 md:w-52"} hover:opacity-80 transition-opacity`}
                aria-label={institution.alt}
              >
                <Image
                  src={institution.src}
                  alt={institution.alt}
                  fill
                  sizes="(max-width: 768px) 176px, 208px"
                  className={`object-contain ${institution.imageClassName ?? ""}`}
                  style={institution.imageStyle}
                />
              </a>
            ))}
          </div>

          <div className="hidden xl:flex flex-col gap-y-10">
            {[
              { items: collaboratorInstitutions.slice(0, 4), width: "w-full", columns: "grid-cols-4" },
              { items: collaboratorInstitutions.slice(4, 8), width: "w-full", columns: "grid-cols-4" },
              { items: collaboratorInstitutions.slice(8, 12), width: "w-full", columns: "grid-cols-4" },
            ].map((row, rowIndex) => (
              <div
                key={rowIndex}
                className={`${row.width} mx-auto grid ${row.columns} items-center gap-x-16 gap-y-8`}
              >
                {row.items.map((institution) => (
                  <div
                    key={institution.src}
                    className="min-w-0 flex justify-center items-center"
                  >
                    <a
                      href={institution.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`relative block max-w-full ${institution.sizeClass ?? "h-14 lg:h-16 w-52"} hover:opacity-80 transition-opacity`}
                      aria-label={institution.alt}
                    >
                      <Image
                        src={institution.src}
                        alt={institution.alt}
                        fill
                        sizes="(max-width: 1024px) 208px, 208px"
                        className={`object-contain ${institution.imageClassName ?? ""}`}
                        style={institution.imageStyle}
                      />
                    </a>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <PastMembersToggle
          title="Past Members, Guest Speakers & Collaborators"
          controlsId="past-members-and-collaborators"
          className="mt-16"
          buttonClassName="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight"
        >
          <div id="past-members-and-collaborators">
            <h4 className="mb-10 text-xl md:text-2xl lg:text-3xl font-normal tracking-tight text-hiveDark text-center">
              Guest Speakers
            </h4>

            <ul id="guest-speakers" className={compactTwoColumnList}>
              {guestSpeakers.map(renderCompactPerson)}
            </ul>

            <h4 className="mt-12 mb-10 text-xl md:text-2xl lg:text-3xl font-normal tracking-tight text-hiveDark text-center">
              Previous Collaborators & Members
            </h4>

            <ul id="previous-members" className={compactTwoColumnList}>
              {previousMembers.map(renderCompactPerson)}
            </ul>

            <PastMembersToggle
              title="Previous Students"
              controlsId="previous-students"
              headingLevel="h4"
              className="mt-12"
              buttonClassName="text-xl md:text-2xl lg:text-3xl font-normal tracking-tight"
            >
              <ul id="previous-students" className={compactTwoColumnList}>
              {previousStudents.map(renderCompactPerson)}
            </ul>
            </PastMembersToggle>
          </div>
        </PastMembersToggle>

        <div className="mt-16 border-t-4 border-hiveGold w-full" />
      </Container>
    </section>
  );
}

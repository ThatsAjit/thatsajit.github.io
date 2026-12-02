// Portfolio index. framework: sel = Selenium + Java (Cucumber), pw = Playwright + C# (Reqnroll), ra = REST Assured + Java (Cucumber).
// Add a row here when a new repository is pushed; the page groups and counts from this list.
const REPOS = [
  // E-commerce
  { name: 'ecommerce-selenium-java',      framework: 'sel', domain: 'E-commerce',          target: 'demoblaze.com',     scenarios: 13, description: 'Selenium + Java Cucumber BDD UI automation framework for the demoblaze.com demo store.' },
  { name: 'ecommerce-playwright-dotnet',  framework: 'pw',  domain: 'E-commerce',          target: 'demoblaze.com',     scenarios: 13, description: 'Playwright + C# Reqnroll BDD UI automation framework for the demoblaze.com demo store.' },
  { name: 'ecommerce-restassured-java',   framework: 'ra',  domain: 'E-commerce',          target: 'DummyJSON API',     scenarios: 16, description: 'REST Assured + Java Cucumber BDD API automation for the DummyJSON shop API: products, carts, JWT auth.' },
  // Banking
  { name: 'banking-selenium-java',        framework: 'sel', domain: 'Banking',             target: 'XYZ Bank demo',     scenarios: 17, description: 'Selenium + Java Cucumber BDD UI automation framework for the XYZ Bank demo app.' },
  { name: 'banking-playwright-dotnet',    framework: 'pw',  domain: 'Banking',             target: 'XYZ Bank demo',     scenarios: 17, description: 'Playwright + C# Reqnroll BDD UI automation framework for the XYZ Bank demo app.' },
  { name: 'banking-restassured-java',     framework: 'ra',  domain: 'Banking',             target: 'WireMock stub',     scenarios: 13, description: 'REST Assured + Java Cucumber BDD API automation for a core banking API, run against an embedded WireMock stub.' },
  // Healthcare
  { name: 'health-selenium-java',         framework: 'sel', domain: 'Healthcare',          target: 'CURA Healthcare',   scenarios: 12, description: 'Selenium + Java Cucumber BDD UI automation framework for the CURA Healthcare demo.' },
  { name: 'health-playwright-dotnet',     framework: 'pw',  domain: 'Healthcare',          target: 'CURA Healthcare',   scenarios: 12, description: 'Playwright + C# Reqnroll BDD UI automation framework for the CURA Healthcare demo.' },
  { name: 'health-restassured-java',      framework: 'ra',  domain: 'Healthcare',          target: 'WireMock stub',     scenarios: 14, description: 'REST Assured + Java Cucumber BDD API automation for a clinic appointments API, run against an embedded WireMock stub.' },
  // Logistics
  { name: 'logistics-selenium-java',      framework: 'sel', domain: 'Logistics',           target: 'BlazeDemo',         scenarios: 8,  description: 'Selenium + Java Cucumber BDD UI automation framework for the BlazeDemo flight booking demo.' },
  { name: 'logistics-playwright-dotnet',  framework: 'pw',  domain: 'Logistics',           target: 'BlazeDemo',         scenarios: 8,  description: 'Playwright + C# Reqnroll BDD UI automation framework for the BlazeDemo flight booking demo.' },
  { name: 'logistics-restassured-java',   framework: 'ra',  domain: 'Logistics',           target: 'WireMock stub',     scenarios: 11, description: 'REST Assured + Java Cucumber BDD API automation for a freight shipments API, run against an embedded WireMock stub.' },
  // Insurance
  { name: 'insurance-selenium-java',      framework: 'sel', domain: 'Insurance',           target: 'Tricentis demo',    scenarios: 13, description: 'Selenium + Java Cucumber BDD UI automation framework for the Tricentis vehicle insurance demo.' },
  { name: 'insurance-playwright-dotnet',  framework: 'pw',  domain: 'Insurance',           target: 'Tricentis demo',    scenarios: 13, description: 'Playwright + C# Reqnroll BDD UI automation framework for the Tricentis vehicle insurance demo.' },
  { name: 'insurance-restassured-java',   framework: 'ra',  domain: 'Insurance',           target: 'WireMock stub',     scenarios: 15, description: 'REST Assured + Java Cucumber BDD API automation for a motor insurance quotes, policies and claims API, run against an embedded WireMock stub.' },
  // Enterprise / CRM
  { name: 'enterprise-selenium-java',     framework: 'sel', domain: 'Enterprise / CRM',    target: 'OrangeHRM',         scenarios: 12, description: 'Selenium + Java Cucumber BDD UI automation framework for the OrangeHRM enterprise HR demo.' },
  { name: 'enterprise-playwright-dotnet', framework: 'pw',  domain: 'Enterprise / CRM',    target: 'OrangeHRM',         scenarios: 12, description: 'Playwright + C# Reqnroll BDD UI automation framework for the OrangeHRM enterprise HR demo.' },
  { name: 'enterprise-restassured-java',  framework: 'ra',  domain: 'Enterprise / CRM',    target: 'OrangeHRM API',     scenarios: 16, description: 'REST Assured + Java Cucumber BDD API automation for the OrangeHRM demo REST API: session login, employees, admin.' },
  // Mobile services
  { name: 'mobile-selenium-java',         framework: 'sel', domain: 'Mobile services',     target: 'OpenCart (mobile)', scenarios: 11, description: 'Selenium + Java Cucumber BDD UI automation with phone emulation for a responsive OpenCart demo store.' },
  { name: 'mobile-playwright-dotnet',     framework: 'pw',  domain: 'Mobile services',     target: 'OpenCart (mobile)', scenarios: 11, description: 'Playwright + C# Reqnroll BDD UI automation with device emulation for a responsive OpenCart demo store.' },
  { name: 'mobile-restassured-java',      framework: 'ra',  domain: 'Mobile services',     target: 'WireMock stub',     scenarios: 13, description: 'REST Assured + Java Cucumber BDD API automation for a mobile operator API: subscribers, plans, top-ups, SIM activation, run against an embedded WireMock stub.' },
  // Reservation systems
  { name: 'reservation-selenium-java',    framework: 'sel', domain: 'Reservation systems', target: 'Restful Booker',    scenarios: 12, description: 'Selenium + Java Cucumber BDD UI automation for the Restful Booker hotel reservation demo.' },
  { name: 'reservation-playwright-dotnet',framework: 'pw',  domain: 'Reservation systems', target: 'Restful Booker',    scenarios: 12, description: 'Playwright + C# Reqnroll BDD UI automation for the Restful Booker hotel reservation demo.' },
  { name: 'reservation-restassured-java', framework: 'ra',  domain: 'Reservation systems', target: 'Restful Booker API',scenarios: 14, description: 'REST Assured + Java Cucumber BDD API automation for the Restful Booker hotel booking API.' },
  // AI-assisted (built on the reservation Selenium framework)
  { name: 'ai-assisted-selenium-java',   framework: 'ai',  domain: 'Reservation systems', target: 'Restful Booker + Claude', scenarios: 15, description: 'AI-assisted Selenium + Java Cucumber BDD framework: self-healing locators, failure triage and scenario drafting with Claude (Anthropic SDK), with a heuristic offline mode so CI stays green without a key.' },
  { name: 'ai-assisted-playwright-dotnet', framework: 'aipw', domain: 'Reservation systems', target: 'Restful Booker + Claude', scenarios: 15, description: 'AI-assisted Playwright + C# Reqnroll BDD framework: self-healing locators, failure triage and scenario drafting with Claude (Anthropic C# SDK), with a heuristic offline mode so CI stays green without a key.' },
  { name: 'ai-assisted-restassured-java',  framework: 'aira', domain: 'Reservation systems', target: 'Restful Booker API + Claude', scenarios: 17, description: 'AI-assisted REST Assured + Java Cucumber BDD API framework: self-healing response field paths, failure triage from the HTTP transcript and scenario drafting with Claude (Anthropic Java SDK), with an offline mode.' }
];

# Technology catalog (build 27215608)

Built from the game files by `tools/extract-catalog.mjs`; do not edit by hand. 274 technologies in 19 domains; 51 are equipment generations whose name the game builds from the class. Languages: cs, de, el, en, es, fr, hu, id, it, ja, ko, nl, pl, pt-BR, ru, th, tr, uk, zh-Hans.

## Agriculture (`agriculture`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Advanced irrigation | `agriculture.irrigation` | - | Maximum capacity +15%: Wheat & grains, Rice, Maize, Fruits & vegetables, Roots & tubers |
| 0 | Agricultural mechanization | `agriculture.mechanization` | - | Labor productivity +27%: Wheat & grains, Rice, Maize, Soybeans, Sugar, Raw timber, Rubber, Roots & tubers, Coffee & cocoa, Palm oil |
| 0 | Soil science | `agriculture.soil_science` | Advanced irrigation | Maximum capacity +12%: Wheat & grains, Rice, Maize, Soybeans, Coffee & cocoa, Roots & tubers |
| 0 | Synthetic fertilizers | `agriculture.synthetic_fertilizers` | - | Maximum capacity +12%: Wheat & grains, Rice, Maize, Roots & tubers |
| 1 | Hybrid breeding | `agriculture.hybrid_selection` | Soil science | Maximum capacity +18%: Wheat & grains, Rice, Maize, Soybeans, Roots & tubers |
| 1 | Integrated crop protection | `agriculture.integrated_protection` | Soil science | Maximum capacity +15%: Fruits & vegetables, Coffee & cocoa, Palm oil, Cotton & fibers, Roots & tubers, Rubber, Sugar |
| 2 | Gene-edited crops | `agriculture.gene_edited_crops` | Genomic selection; Gene editing | Maximum capacity +24%: Wheat & grains, Rice, Maize, Soybeans |
| 2 | Genomic selection | `agriculture.genomic_selection` | Hybrid breeding; Genomics | Maximum capacity +21%: Livestock, Dairy products, Wheat & grains, Soybeans |
| 2 | Precision agriculture | `agriculture.precision_farming` | Agricultural mechanization; Mobile broadband; Earth observation | Labor productivity +24%: Wheat & grains, Rice, Maize, Soybeans, Cotton & fibers, Livestock, Dairy products, Fish |
| 2 | Water-efficient irrigation | `agriculture.water_efficient_irrigation` | Advanced irrigation; Smart water networks | Maximum capacity +21%: Wheat & grains, Rice, Fruits & vegetables |
| 3 | Agricultural robotics | `agriculture.agricultural_robotics` | Precision agriculture; Autonomous factories | Labor productivity +36%: Wheat & grains, Rice, Maize, Fruits & vegetables |
| 3 | Controlled-environment agriculture | `agriculture.controlled_environment` | Precision agriculture; Smart grid | Maximum capacity +36%: Fruits & vegetables |

## Food & water (`food_water`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Drinking water treatment | `food_water.drinking_water_treatment` | - | Maximum capacity +12%: Water & sanitation, Health & social care |
| 0 | Food safety | `food_water.food_safety` | - | Maximum capacity +9%: Processed food, Dairy products, Fish, Beverages, Tobacco |
| 0 | Sewerage networks | `food_water.sewerage_networks` | Drinking water treatment | Labor productivity +12%: Water & sanitation, Health & social care |
| 0 | Sanitation | `health_biotech.sanitation` | - | Maximum capacity +12%: Water & sanitation, Health & social care |
| 1 | Cold chain | `agriculture.cold_chain` | Agricultural mechanization | Maximum capacity +18%: Fish, Dairy products, Fruits & vegetables, Processed food |
| 1 | Industrial food processing | `food_water.industrial_food_processing` | Food safety; Standardized production | Labor productivity +18%: Processed food, Beverages |
| 2 | Desalination | `food_water.desalination` | Drinking water treatment; Utility-scale renewables | Maximum capacity +27%: Water & sanitation |
| 2 | Precision fermentation | `food_water.precision_fermentation` | Fermentation bioprocessing; Process automation | Maximum capacity +24%: Processed food, Dairy products |
| 2 | Smart water networks | `food_water.smart_water_networks` | Sewerage networks; Digital identity and services | Labor productivity +24%: Water & sanitation |
| 2 | Wastewater reuse | `food_water.wastewater_reuse` | Sewerage networks; Smart grid | Maximum capacity +21%: Water & sanitation, Fruits & vegetables |
| 3 | Cellular proteins | `agriculture.cellular_proteins` | Synthetic biology; Ultra-precise recycling | Maximum capacity +30%: Processed food |
| 3 | Closed-loop food systems | `food_water.closed_loop_food_systems` | Precision fermentation; Wastewater reuse | Maximum capacity +42%: Processed food, Fruits & vegetables |

## Health (`health`, 13)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Generic medicines | `health_biotech.generic_medicines` | Standardized production | Maximum capacity +15%: Pharmaceuticals, Health & social care |
| 0 | Antibiotics | `health.antibiotics` | Generic medicines | Maximum capacity +15%: Pharmaceuticals, Health & social care |
| 0 | Primary care networks | `health.primary_care_networks` | - | Maximum capacity +12%: Health & social care |
| 0 | Surgical asepsis | `health.sterile_surgery` | Primary care networks | Labor productivity +12%: Health & social care |
| 1 | Medical imaging | `health_biotech.medical_imaging` | Metrology and quality control; Chip design | Maximum capacity +15%: Medical devices, Health & social care |
| 1 | Molecular diagnostics | `health_biotech.molecular_diagnostics` | Medical imaging | Labor productivity +15%: Health & social care, R&D |
| 1 | Vaccination and cold chain | `health_biotech.vaccination_cold_chain` | Generic medicines; Cold chain | Maximum capacity +15%: Pharmaceuticals, Health & social care |
| 1 | Epidemiological surveillance | `health.epidemiological_surveillance` | Vaccination and cold chain; Database systems | Labor productivity +18%: Health & social care, Public administration |
| 1 | Intensive care | `health.intensive_care` | Surgical asepsis; Medical imaging | Maximum capacity +18%: Health & social care, Medical devices |
| 1 | Transplant medicine | `health.transplant_medicine` | Surgical asepsis; Intensive care | Labor productivity +18%: Health & social care |
| 2 | Robotic surgery | `health.robotic_surgery` | Intensive care; Computer vision; Industrial robotics | Labor productivity +27%: Health & social care |
| 3 | Extracorporeal neonatology | `health.extracorporeal_neonatology` | Intensive care; Regenerative medicine | Maximum capacity +12%: Health & social care |
| 3 | Regenerative medicine | `health.regenerative_medicine` | Transplant medicine; Cell therapies | Maximum capacity +42%: Health & social care |

## Biotechnology (`biotech`, 13)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Fermentation bioprocessing | `biotech.fermentation_bioprocessing` | Standardized production | Maximum capacity +12%: Pharmaceuticals, Specialty chemicals |
| 1 | Monoclonal antibodies | `biotech.monoclonal_antibodies` | Recombinant biologics | Maximum capacity +18%: Pharmaceuticals, Health & social care |
| 1 | Recombinant biologics | `biotech.recombinant_biologics` | Fermentation bioprocessing; Molecular diagnostics | Maximum capacity +18%: Pharmaceuticals |
| 2 | Cell therapies | `biotech.cell_therapies` | Genomics; Monoclonal antibodies | Maximum capacity +27%: Health & social care |
| 2 | Bioproduction and messenger RNA | `health_biotech.bioproduction_mrna` | Genomics; Process automation | Maximum capacity +24%: Pharmaceuticals |
| 2 | Genomics | `health_biotech.genomics` | Molecular diagnostics; Cloud computing | Maximum capacity +18%: R&D, Pharmaceuticals |
| 2 | Precision medicine | `health_biotech.precision_medicine` | Genomics; Machine learning | Labor productivity +21%: Health & social care, Pharmaceuticals |
| 3 | Xenotransplantation | `biotech.xenotransplantation` | Cell therapies; Gene editing | Maximum capacity +42%: Health & social care |
| 3 | Cultivated organs | `health_biotech.cultivated_organs` | Synthetic biology; Additive manufacturing | Maximum capacity +30%: Medical devices, Health & social care |
| 3 | Gestation outside the body | `health_biotech.full_ectogenesis` | Extracorporeal neonatology; Cultivated organs | Unlocks capability: biotech:ectogenesis; Maximum capacity +6%: Health & social care |
| 3 | Gene editing | `health_biotech.gene_editing` | Bioproduction and messenger RNA | Maximum capacity +27%: Pharmaceuticals, R&D |
| 3 | Senescence therapies | `health_biotech.senescence_therapies` | Cultivated organs; Fault-tolerant quantum computing | Maximum capacity +36%: Pharmaceuticals, Health & social care |
| 3 | Synthetic biology | `health_biotech.synthetic_biology` | Gene editing; Autonomous agents | Maximum capacity +27%: Specialty chemicals, Pharmaceuticals, Processed food |

## Energy (`energy`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Advanced refining | `energy.advanced_refining` | - | Maximum capacity +15%: Refined fuels, Chemicals, Biofuels |
| 1 | Combined cycle | `energy.combined_cycle` | Metrology and quality control | Future power project design +4%: gas |
| 1 | Generation II-III fission | `energy.fission_gen23` | Metrology and quality control; Advanced ore processing | Future power project design +6%: nuclear |
| 1 | Geothermal systems | `energy.geothermal_systems` | Geophysical prospecting | Maximum capacity +12%: Refined fuels, Industrial gases; Future power project design +6%: geothermal |
| 1 | Utility-scale renewables | `energy.utility_renewables` | National high-voltage grid | Future power project design +8%: wind, solar |
| 2 | Advanced fission and small modular reactors | `energy.advanced_fission_smr` | Generation II-III fission; Modular construction | Future power project design +10%: nuclear |
| 2 | Carbon capture | `energy.carbon_capture` | Combined cycle; Deepwater extraction | Unlocks capability: carbon_feedstock_routes |
| 2 | Hydrogen and synthetic fuels | `energy.hydrogen_synfuels` | Utility-scale renewables; Process automation | Unlocks capability: hydrogen_routes |
| 2 | Offshore wind | `energy.offshore_wind` | Utility-scale renewables; Efficient shipbuilding | Maximum capacity +21%: Machinery & equipment, Electronic components |
| 3 | Enhanced geothermal systems | `energy.enhanced_geothermal` | Geothermal systems; Horizontal drilling and fracturing | Maximum capacity +36%: Refined fuels, Industrial gases; Future power project design +10%: geothermal |
| 3 | Deuterium-tritium fusion | `energy.fusion_dt` | Advanced fission and small modular reactors; Superalloys; Autonomous agents | Labor productivity +18%: R&D, Industrial gases |
| 3 | Helium-3 fusion | `energy.fusion_helium3` | Deuterium-tritium fusion; Industrial helium-3 cycle; Functional nanomaterials | Future power project design +8%: fusion_he3 |

## Grids & storage (`grid_storage`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | AC transmission | `grid_storage.ac_transmission` | Industrial electrification | Labor productivity +9%: Electronic components, Public administration |
| 0 | Synchronous grid control | `grid_storage.synchronous_control` | AC transmission | Maximum capacity +9%: Electronic components |
| 1 | National high-voltage grid | `energy.national_grid_hvdc` | Industrial electrification | Labor productivity +12%: Telecom equipment |
| 1 | Power interconnectors | `grid_storage.interconnectors` | National high-voltage grid | Labor productivity +15%: Electronic components, Construction (buildings & infrastructure) |
| 1 | Microgrids | `grid_storage.microgrids` | AC transmission; Fixed internet | Maximum capacity +15%: Electronic components, Batteries |
| 1 | Pumped hydro storage | `grid_storage.pumped_hydro` | AC transmission; CNC machine tools | Maximum capacity +15%: Construction (buildings & infrastructure), Machinery & equipment |
| 2 | Grid storage | `energy.grid_storage` | Utility-scale renewables; Rare earth separation | Maximum capacity +21%: Batteries |
| 2 | Smart grid | `energy.smart_grid` | National high-voltage grid; Cloud computing | Labor productivity +18%: Telecommunications |
| 2 | Demand response | `grid_storage.demand_response` | Smart grid; Cloud computing | Labor productivity +21%: Electronic components, Software & digital |
| 2 | Long-duration storage | `grid_storage.long_duration_storage` | Grid storage; Rare earth separation | Maximum capacity +24%: Batteries, Industrial gases |
| 3 | Superconducting transmission | `grid_storage.superconducting_transmission` | National high-voltage grid; Functional nanomaterials | Labor productivity +39%: Electronic components |
| 3 | Vehicle-to-grid | `grid_storage.vehicle_to_grid` | Demand response; Electric mobility | Maximum capacity +33%: Batteries, Electronic components |

## Materials & chemistry (`materials_chemistry`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Conventional drilling | `extraction_materials.conventional_drilling` | - | Unlocks capability: extraction:conventionnel |
| 0 | Geophysical prospecting | `extraction_materials.geophysical_prospecting` | - | Labor productivity +12%: Iron ore, Bauxite, Copper ore, Gold, Rare earths, Platinum-group metals, Lithium, Cobalt, Nickel, Phosphate, Potash, Manganese & chromium, Tin, Diamonds, Uranium |
| 1 | Advanced ore processing | `extraction_materials.advanced_ore_processing` | Geophysical prospecting | Maximum capacity +18%: Iron ore, Bauxite, Copper ore, Nickel, Gold, Platinum-group metals, Phosphate, Potash, Manganese & chromium, Tin, Diamonds, Industrial minerals |
| 1 | Deepwater extraction | `extraction_materials.deepwater` | Geophysical prospecting; Conventional drilling | Unlocks capability: extraction:deepwater |
| 1 | Heavy oil | `extraction_materials.heavy_oil` | Conventional drilling | Unlocks capability: extraction:lourds |
| 1 | Horizontal drilling and fracturing | `extraction_materials.horizontal_fracturing` | Conventional drilling | Unlocks capability: extraction:schiste |
| 2 | Arctic extraction | `extraction_materials.arctic_extraction` | Deepwater extraction | Unlocks capability: extraction:arctique |
| 2 | Lightweight alloys and composites | `extraction_materials.light_alloys_composites` | Advanced ore processing; Metrology and quality control | Maximum capacity +21%: Aluminum, Aerospace components, Auto components |
| 2 | Rare earth separation | `extraction_materials.rare_earth_separation` | Advanced ore processing | Maximum capacity +24%: Rare earths, Lithium, Cobalt |
| 2 | Superalloys | `extraction_materials.superalloys` | Lightweight alloys and composites | Maximum capacity +24%: Specialty chemicals, Aerospace components, Machinery & equipment |
| 3 | Advanced ceramics | `extraction_materials.advanced_ceramics` | Superalloys | Maximum capacity +24%: Specialty chemicals, Electronic components, Medical devices |
| 3 | Functional nanomaterials | `extraction_materials.functional_nanomaterials` | Advanced ceramics; Advanced lithography | Maximum capacity +30%: Specialty chemicals, Semiconductors, Batteries |

## Industry (`industry`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Industrial electrification | `industry.electrification` | - | Labor productivity +12%: Steel, Construction materials, Paper & packaging, Processed food |
| 0 | Metrology and quality control | `industry.quality_metrology` | Standardized production | Maximum capacity +12%: Machinery & equipment, Auto components, Electronic components, Trucks and buses, Construction equipment, Consumer goods, Furniture, Clothing, Luxury goods |
| 0 | Standardized production | `industry.standardized_production` | - | Labor productivity +15%: Metal products, Fabric, Wood products, Consumer goods, Clothing, Furniture, Luxury goods, Tobacco, Ammunition, Military explosives |
| 1 | CNC machine tools | `industry.cnc_machine_tools` | Metrology and quality control; Industrial electrification | Labor productivity +21%: Machinery & equipment, Metal products, Construction equipment, Military land systems, Military aircraft, Military vessels |
| 1 | Process automation | `industry.process_automation` | CNC machine tools | Labor productivity +21%: Chemicals, Steel, Aluminum, Refined fuels, Crude oil, Natural gas, Coal, Hydrogen, Biofuels, Carbon feedstock, Base metals, Specialty chemicals, Plastics, Fertilizer |
| 2 | Additive manufacturing | `industry.additive_manufacturing` | CNC machine tools; Lightweight alloys and composites | Maximum capacity +24%: Metal products, Aerospace components, Medical devices |
| 2 | Flexible manufacturing | `industry.flexible_manufacturing` | Industrial robotics | Maximum capacity +21%: Auto components, Aerospace components, Medical devices, Fabric, Military land systems, Military aircraft, Military vessels, Ammunition |
| 2 | Industrial heat pumps | `industry.industrial_heat_pumps` | Process automation; Utility-scale renewables | Maximum capacity +21%: Machinery & equipment, Chemicals, Processed food, Steel, Paper & packaging, Fertilizer |
| 2 | Industrial robotics | `industry.industrial_robotics` | Process automation; Chip design | Labor productivity +27%: Automobiles, Trucks and buses, Consumer electronics, Machinery & equipment, Auto components, Aerospace components, Batteries, Medical devices |
| 3 | Autonomous factories | `industry.autonomous_factories` | Digital twins; Autonomous agents | Labor productivity +39%: Automobiles, Trucks and buses, Consumer electronics, Machinery & equipment, Semiconductors |
| 3 | Digital twins | `industry.digital_twins` | Flexible manufacturing; Cloud computing | Maximum capacity +24%: Machinery & equipment, Civilian ships, Aerospace & defense |
| 3 | Ultra-precise recycling | `industry.ultraprecision_recycling` | Additive manufacturing; Functional nanomaterials | Maximum capacity +36%: Waste & recycling, Base metals, Rare earths |

## Construction (`construction`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Building codes | `construction.building_codes` | - | Labor productivity +9%: Construction (buildings & infrastructure), Public administration |
| 0 | Mechanized civil engineering | `construction.mechanized_civil_engineering` | Industrial electrification | Labor productivity +12%: Construction (buildings & infrastructure), Construction equipment |
| 0 | Reinforced concrete | `construction.reinforced_concrete` | - | Maximum capacity +9%: Construction (buildings & infrastructure), Construction materials |
| 0 | Steel-frame construction | `construction.steel_frames` | Reinforced concrete | Labor productivity +9%: Construction (buildings & infrastructure), Steel |
| 1 | Prefabricated housing | `construction.prefabricated_housing` | Modular construction; Building codes | Maximum capacity +18%: Construction (buildings & infrastructure), Wood products |
| 1 | Seismic engineering | `construction.seismic_engineering` | Building codes; Metrology and quality control | Maximum capacity +15%: Construction (buildings & infrastructure) |
| 1 | Tunnel boring machines | `construction.tunnel_boring` | Mechanized civil engineering; CNC machine tools | Labor productivity +18%: Construction (buildings & infrastructure), Construction equipment |
| 1 | Modular construction | `industry.modular_construction` | Standardized production | Labor productivity +24%: Construction (buildings & infrastructure), Construction materials, Construction equipment |
| 2 | Automated construction | `construction.automated_construction` | Mechanized civil engineering; Industrial robotics | Labor productivity +27%: Construction (buildings & infrastructure) |
| 2 | High-performance buildings | `construction.high_performance_buildings` | Prefabricated housing; Smart grid | Maximum capacity +24%: Construction (buildings & infrastructure), Electronic components, Real estate |
| 3 | Carbon-negative concrete | `construction.carbon_negative_concrete` | High-performance buildings; Carbon capture | Maximum capacity +39%: Construction materials, Construction (buildings & infrastructure) |
| 3 | Self-healing materials | `construction.self_healing_materials` | Automated construction; Functional nanomaterials | Labor productivity +39%: Construction (buildings & infrastructure) |

## Transport & logistics (`transport_logistics`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Intermodal freight | `transport_aerospace.intermodal_freight` | Road logistics | Maximum capacity +15%: Public transit, Sea transport (passengers), Trucking & warehousing, Wholesale trade |
| 0 | Road logistics | `transport_aerospace.road_logistics` | - | Labor productivity +12%: Trucking & warehousing, Wholesale trade, Retail trade |
| 1 | Civil jet airframes | `transport_aerospace.civil_jet_airframe` | CNC machine tools; Lightweight alloys and composites | Maximum capacity +18%: Aerospace & defense, Aerospace components |
| 1 | Efficient shipbuilding | `transport_aerospace.efficient_shipbuilding` | Intermodal freight; CNC machine tools | Labor productivity +21%: Civilian ships, Sea transport (passengers) |
| 1 | Electrified rail | `transport_aerospace.electrified_rail` | Intermodal freight; Industrial electrification | Labor productivity +18%: Public transit |
| 2 | Composite airframes | `transport_aerospace.composite_airframes` | Modern turbofans; Lightweight alloys and composites | Maximum capacity +27%: Aerospace & defense, Aerospace components |
| 2 | Digital avionics | `transport_aerospace.digital_avionics` | Civil jet airframes; Mature semiconductor fabs | Labor productivity +21%: Aerospace & defense, Air transport |
| 2 | Electric mobility | `transport_aerospace.electric_mobility` | Grid storage; Mature semiconductor fabs | Maximum capacity +24%: Automobiles, Batteries |
| 2 | High-speed rail | `transport_aerospace.high_speed_rail` | Electrified rail; Metrology and quality control | Maximum capacity +18%: Public transit, Construction (buildings & infrastructure) |
| 2 | Modern turbofans | `transport_aerospace.modern_turbofans` | Civil jet airframes; Superalloys | Maximum capacity +24%: Aerospace & defense, Aerospace components, Air transport |
| 3 | Autonomous logistics | `transport_aerospace.autonomous_logistics` | Electric mobility; Autonomous agents | Labor productivity +33%: Trucking & warehousing, Public transit, Sea transport (passengers) |
| 3 | Low-carbon aviation | `transport_aerospace.low_carbon_aviation` | Composite airframes; Hydrogen and synthetic fuels | Maximum capacity +30%: Aerospace & defense, Air transport, Hydrogen |

## Electronics (`electronics`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Industrial electronics | `electronics.industrial_electronics` | Industrial electrification | Maximum capacity +9%: Electronic components, Machinery & equipment |
| 0 | Integrated circuits | `electronics.integrated_circuits` | Transistor manufacturing | Labor productivity +12%: Semiconductors, Consumer electronics |
| 0 | Printed circuit boards | `electronics.printed_circuit_boards` | Industrial electronics | Maximum capacity +9%: Electronic components, Consumer electronics |
| 0 | Transistor manufacturing | `electronics.transistor_manufacturing` | Metrology and quality control | Maximum capacity +12%: Semiconductors, Consumer electronics |
| 1 | Chip design | `digital.chip_design` | Metrology and quality control | Maximum capacity +15%: Semiconductors, Electronic components |
| 1 | Optoelectronics | `electronics.optoelectronics` | Integrated circuits | Maximum capacity +15%: Electronic components, Telecom equipment |
| 1 | Power electronics | `electronics.power_electronics` | Integrated circuits; Industrial electrification | Maximum capacity +15%: Electronic components, Batteries |
| 2 | Mature semiconductor fabs | `digital.mature_fabs` | Chip design; Process automation | Maximum capacity +24%: Semiconductors, Electronic components |
| 2 | Wide-bandgap semiconductors | `electronics.wide_bandgap_semiconductors` | Mature semiconductor fabs; Advanced ceramics | Maximum capacity +24%: Semiconductors, Electronic components |
| 3 | Advanced lithography | `digital.advanced_lithography` | Mature semiconductor fabs; Flexible manufacturing; Advanced ceramics | Maximum capacity +36%: Semiconductors |
| 3 | Quantum sensors | `digital.quantum_sensing` | Advanced lithography; Functional nanomaterials | Maximum capacity +24%: R&D, Medical devices, Military electronics |
| 3 | Photonic integrated circuits | `electronics.photonic_integrated_circuits` | Optoelectronics; Advanced lithography | Maximum capacity +39%: Semiconductors, Telecom equipment |

## Computing & data (`computing_data`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Database systems | `computing_data.database_systems` | Mainframe computing | Labor productivity +12%: Banking, Insurance, Public administration |
| 0 | Mainframe computing | `computing_data.mainframe_computing` | Integrated circuits | Labor productivity +9%: Banking, Public administration |
| 0 | Personal computing | `computing_data.personal_computing` | Integrated circuits | Maximum capacity +9%: Consumer electronics, Software & digital |
| 1 | Distributed systems | `computing_data.distributed_systems` | Database systems; Fixed internet | Labor productivity +15%: Software & digital, Internet platforms, Media & video games |
| 1 | Open-source ecosystems | `computing_data.open_source_ecosystems` | Personal computing | Maximum capacity +15%: Software & digital, R&D |
| 1 | Supercomputing | `computing_data.supercomputing` | Mainframe computing; Chip design | Maximum capacity +15%: R&D, Software & digital |
| 1 | Cloud computing | `digital.cloud_computing` | Fixed internet; Industrial electrification | Labor productivity +18%: Software & digital, Business services, Banking |
| 2 | Edge computing | `computing_data.edge_computing` | Cloud computing; Mobile broadband | Labor productivity +24%: Software & digital, Telecommunications |
| 2 | Exascale computing | `computing_data.exascale_computing` | Supercomputing; Mature semiconductor fabs | Maximum capacity +27%: R&D, Software & digital |
| 3 | Biological computing | `computing_data.biological_computing` | Neuromorphic computing; Synthetic biology | Maximum capacity +42%: R&D |
| 3 | Neuromorphic computing | `computing_data.neuromorphic_computing` | Exascale computing; Functional nanomaterials | Maximum capacity +39%: Semiconductors, Software & digital |
| 3 | Fault-tolerant quantum computing | `digital.fault_tolerant_quantum` | Quantum sensors; Autonomous agents | Maximum capacity +36%: R&D, Software & digital |

## Telecoms & cyber defense (`telecom_cyber`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Fixed internet | `digital.fixed_internet` | - | Maximum capacity +12%: Telecommunications, Software & digital, Education |
| 0 | Broadcast networks | `telecom_cyber.broadcast_networks` | Industrial electronics | Maximum capacity +9%: Telecommunications, Telecom equipment |
| 0 | Microwave links | `telecom_cyber.microwave_links` | Optoelectronics | Labor productivity +9%: Telecommunications |
| 1 | Mobile broadband | `digital.mobile_broadband` | Fixed internet | Maximum capacity +15%: Telecommunications, Internet platforms, Retail trade, Hotels, Restaurants, Tourism, Personal services, Recreation & culture, Media & video games |
| 1 | Fiber optics | `telecom_cyber.fiber_optics` | Fixed internet | Maximum capacity +15%: Telecommunications, Telecom equipment |
| 1 | Satellite communications | `telecom_cyber.satellite_communications` | Microwave links; Orbital launch | Maximum capacity +15%: Telecommunications, Aerospace components |
| 1 | Sovereign Internet exchange | `telecom_cyber.sovereign_internet_exchange` | Fixed internet; Database systems | Labor productivity +15%: Internet platforms, Public administration |
| 2 | Systemic cybersecurity | `digital.systemic_cybersecurity` | Cloud computing | Maximum capacity +18%: Software & digital, Telecommunications, Banking, Insurance, Business services |
| 2 | 5G networks | `telecom_cyber.five_g_networks` | Mobile broadband | Maximum capacity +24%: Telecommunications, Telecom equipment |
| 2 | Post-quantum cryptography | `telecom_cyber.post_quantum_cryptography` | Systemic cybersecurity; Supercomputing | Labor productivity +24%: Banking, Military electronics, Public administration |
| 3 | Quantum communications | `telecom_cyber.quantum_communications` | Post-quantum cryptography; Quantum sensors | Labor productivity +42%: Telecommunications, Military electronics |
| 3 | 6G networks | `telecom_cyber.six_g_networks` | 5G networks; Fiber optics | Maximum capacity +39%: Telecommunications, Telecom equipment |

## AI & robotics (`ai_robotics`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Expert systems | `ai_robotics.expert_systems` | Database systems | Labor productivity +9%: Business services, Public administration |
| 0 | Industrial control software | `ai_robotics.industrial_control_software` | Personal computing; Process automation | Labor productivity +12%: Machinery & equipment, Software & digital |
| 1 | Computer vision | `ai_robotics.computer_vision` | Expert systems; Chip design | Maximum capacity +15%: Software & digital, Consumer electronics |
| 1 | Natural language processing | `ai_robotics.natural_language_processing` | Expert systems; Distributed systems | Labor productivity +15%: Software & digital, Business services |
| 2 | Foundation models | `ai_robotics.foundation_models` | Machine learning; Exascale computing | Labor productivity +27%: Software & digital, Business services, R&D |
| 2 | General-purpose robotics | `ai_robotics.general_purpose_robotics` | Computer vision; Industrial robotics | Labor productivity +27%: Machinery & equipment, Construction (buildings & infrastructure), Trucking & warehousing, Industrial minerals, Waste & recycling |
| 2 | Reinforcement learning | `ai_robotics.reinforcement_learning` | Machine learning; Supercomputing | Maximum capacity +24%: Software & digital, R&D |
| 2 | Machine learning | `digital.machine_learning` | Cloud computing; Chip design | Labor productivity +24%: Software & digital, R&D, Business services |
| 3 | Embodied AI | `ai_robotics.embodied_ai` | Foundation models; General-purpose robotics | Maximum capacity +39%: Machinery & equipment, Software & digital |
| 3 | Human-AI collectives | `ai_robotics.human_ai_collectives` | Embodied AI; Quantum communications | Labor productivity +42%: Education, R&D, Public administration |
| 3 | Self-improving AI | `ai_robotics.self_improving_ai` | Autonomous agents; Neuromorphic computing | Maximum capacity +45%: R&D, Software & digital |
| 3 | Autonomous agents | `digital.autonomous_agents` | Machine learning; Advanced lithography | Labor productivity +33%: Software & digital, Business services, Trucking & warehousing |

## Public systems (`public_systems`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Census and statistics | `public_systems.census_statistics` | - | Labor productivity +9%: Public administration |
| 0 | Civil registration | `public_systems.civil_registration` | Census and statistics | Maximum capacity +9%: Public administration, Health & social care |
| 0 | Public accounting | `public_systems.public_accounting` | Census and statistics | Labor productivity +9%: Public administration, Banking |
| 0 | Tax administration | `public_systems.tax_administration` | Public accounting | Maximum capacity +12%: Public administration |
| 1 | Digital identity and services | `digital.digital_identity_services` | Mobile broadband; Cloud computing | Labor productivity +15%: Public administration, Banking, Insurance |
| 1 | Electronic payments | `public_systems.electronic_payments` | Public accounting; Database systems | Labor productivity +15%: Banking, Retail trade, Hotels, Restaurants, Tourism, Personal services, Recreation & culture |
| 1 | Emergency services | `public_systems.emergency_services` | Civil registration; Broadcast networks | Maximum capacity +15%: Public administration, Health & social care |
| 1 | Geospatial land registry | `public_systems.geospatial_land_registry` | Civil registration; Earth observation | Labor productivity +15%: Real estate, Public administration |
| 2 | Digital democracy | `public_systems.digital_democracy` | Digital identity and services; Systemic cybersecurity | Labor productivity +21%: Public administration, Internet platforms |
| 2 | Interoperable government | `public_systems.interoperable_government` | Digital identity and services; Distributed systems | Labor productivity +24%: Public administration |
| 2 | Real-time fiscal systems | `public_systems.real_time_fiscal_systems` | Tax administration; Interoperable government | Maximum capacity +24%: Public administration, Banking |
| 3 | Anticipatory governance | `public_systems.anticipatory_governance` | Real-time fiscal systems; Foundation models | Labor productivity +39%: Public administration |

## Climate & environment (`climate_environment`, 12)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Emissions inventory | `climate_environment.emissions_inventory` | Census and statistics | Labor productivity +9%: Public administration, Business services |
| 0 | Meteorological observation | `climate_environment.meteorological_observation` | - | Maximum capacity +9%: R&D, Public administration |
| 0 | Pollution control | `climate_environment.pollution_control` | Sewerage networks | Maximum capacity +12%: Water & sanitation, Waste & recycling |
| 1 | Climate modeling | `climate_environment.climate_modeling` | Meteorological observation; Supercomputing | Maximum capacity +18%: R&D |
| 1 | Ecosystem restoration | `climate_environment.ecosystem_restoration` | Pollution control; Soil science | Maximum capacity +15%: Raw timber, Fish, Fruits & vegetables |
| 1 | Urban air quality | `climate_environment.urban_air_quality` | Emissions inventory; Epidemiological surveillance | Labor productivity +15%: Health & social care, Public administration |
| 2 | Circular economy | `climate_environment.circular_economy` | Pollution control; Process automation | Maximum capacity +24%: Waste & recycling, Base metals, Plastics |
| 2 | Climate-resilient cities | `climate_environment.climate_resilient_cities` | Climate modeling; High-performance buildings | Maximum capacity +24%: Construction (buildings & infrastructure), Public administration |
| 2 | Industrial decarbonization | `climate_environment.industrial_decarbonization` | Emissions inventory; Industrial heat pumps | Labor productivity +24%: Steel, Construction materials, Chemicals |
| 3 | Carbon removal | `climate_environment.carbon_removal` | Carbon capture; Climate modeling | Maximum capacity +39%: Carbon feedstock, Waste & recycling |
| 3 | Planetary climate stabilization | `climate_environment.planetary_stabilization` | Carbon removal; Solar radiation management | Labor productivity +45%: R&D, Public administration |
| 3 | Solar radiation management | `climate_environment.solar_radiation_management` | Climate modeling; Earth observation | Maximum capacity +39%: R&D, Aerospace components |

## Space (`space`, 13)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Orbital launch | `space.orbital_launch` | Military aircraft propulsion | Unlocks capability: space:orbital_systems |
| 1 | Earth observation | `space.earth_observation` | Orbital launch; Mature semiconductor fabs | Maximum capacity +12%: R&D, Telecommunications |
| 1 | Lunar robotics | `space.lunar_robotics` | Earth observation; Machine learning | Unlocks capability: space:lunar_robotics |
| 2 | Cislunar heavy cargo | `space.cislunar_heavy_cargo` | Reusable launch vehicles; Lunar robotics | Unlocks capability: space:lunar_heavy_cargo |
| 2 | Closed-loop life support | `space.closed_loop_life_support` | Crewed space operations; Bioproduction and messenger RNA | Unlocks capability: space:closed_loop_life_support; Maximum capacity +18%: R&D, Medical devices |
| 2 | Crewed space operations | `space.crewed_operations` | Orbital launch; Medical imaging | Unlocks capability: space:crewed_lunar_ops |
| 2 | Radiation protection | `space.radiation_protection` | Crewed space operations; Advanced ceramics | Maximum capacity +18%: Specialty chemicals, Medical devices |
| 2 | Reusable launch vehicles | `space.reusable_launchers` | Orbital launch; Digital twins | Maximum capacity +21%: Aerospace components, Aerospace & defense |
| 3 | Advanced surface power | `space.advanced_surface_power` | Lunar resource utilization; Advanced fission and small modular reactors | Unlocks capability: space:advanced_surface_power |
| 3 | Industrial helium-3 cycle | `space.helium3_cycle` | Lunar resource utilization; Advanced surface power; Rare earth separation | Unlocks capability: helium3_cycle |
| 3 | Interplanetary logistics | `space.interplanetary_logistics` | Cislunar heavy cargo; Closed-loop life support; Deuterium-tritium fusion | Unlocks capability: space:interplanetary_logistics; Maximum capacity +30%: R&D, Aerospace components |
| 3 | Lunar resource utilization | `space.lunar_isru` | Cislunar heavy cargo; Lunar robotics | Unlocks capability: space:lunar_isru |
| 3 | Martian resource utilization | `space.mars_isru` | Interplanetary logistics; Lunar resource utilization | Unlocks capability: space:mars_isru |

## Conventional defense (`defense_conventional`, 58)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 0 | Military aircraft propulsion | `defense_air_strategic.military_propulsion` | Civil jet airframes | Unlocks capability: military:jet_propulsion |
| 0 | Artillery & rocket launchers · Generation 3 | `military.arty.g3` | CNC machine tools | Unlocks equipment model: arty generation 3 |
| 0 | Armored fighting vehicles · Generation 3 | `military.ifv.g3` | CNC machine tools | Unlocks equipment model: ifv generation 3 |
| 0 | Main battle tanks · Generation 3 | `military.mbt.g3` | CNC machine tools | Unlocks equipment model: mbt generation 3 |
| 1 | Amphibious ships · Generation 4 | `military.amphib.g4` | Efficient shipbuilding | Unlocks equipment model: amphib generation 4 |
| 1 | Artillery & rocket launchers · Generation 4 | `military.arty.g4` | Artillery & rocket launchers · Generation 3; Chip design | Unlocks equipment model: arty generation 4 |
| 1 | Attack helicopters · Generation 4 | `military.attackHeli.g4` | Digital avionics | Unlocks equipment model: attackHeli generation 4 |
| 1 | Bombers & heavy strike · Generation 4 | `military.bomber.g4` | Digital avionics | Unlocks equipment model: bomber generation 4 |
| 1 | Aircraft carriers · Generation 4 | `military.carrier.g4` | Efficient shipbuilding; Fighter aircraft · Generation 4 | Unlocks equipment model: carrier generation 4 |
| 1 | Corvettes & patrol craft · Generation 4 | `military.corvette.g4` | Efficient shipbuilding | Unlocks equipment model: corvette generation 4 |
| 1 | Destroyers & frigates · Generation 4 | `military.destroyer.g4` | Efficient shipbuilding | Unlocks equipment model: destroyer generation 4 |
| 1 | Combat drones · Generation 4 | `military.drone.g4` | Digital avionics | Unlocks equipment model: drone generation 4 |
| 1 | Fighter aircraft · Generation 4 | `military.fighter.g4` | Digital avionics | Unlocks equipment model: fighter generation 4 |
| 1 | Armored fighting vehicles · Generation 4 | `military.ifv.g4` | Armored fighting vehicles · Generation 3; Chip design | Unlocks equipment model: ifv generation 4 |
| 1 | Ammunition manufacturing | `military.industry.ammunition` | Standardized production; Metrology and quality control | Unlocks capability: military:industry:ammunition |
| 1 | Vehicle and artillery manufacturing | `military.industry.land_weapons` | Metrology and quality control; CNC machine tools | Unlocks capability: military:industry:land_weapons |
| 1 | Missile launchers · Generation 4 | `military.launcher.g4` | Cruise missiles | Unlocks equipment model: launcher generation 4 |
| 1 | Main battle tanks · Generation 4 | `military.mbt.g4` | Main battle tanks · Generation 3; Chip design | Unlocks equipment model: mbt generation 4 |
| 1 | Ballistic & cruise missiles · Generation 4 | `military.missile.g4` | Cruise missiles | Unlocks equipment model: missile generation 4 |
| 1 | Long-range air defense · Generation 4 | `military.sam.g4` | Chip design | Unlocks equipment model: sam generation 4 |
| 1 | Military satellites · Generation 4 | `military.satellite.g4` | Earth observation | Unlocks equipment model: satellite generation 4 |
| 1 | Submarines · Generation 4 | `military.sub.g4` | Efficient shipbuilding | Unlocks equipment model: sub generation 4 |
| 2 | Amphibious ships · Generation 5 | `military.amphib.g5` | Amphibious ships · Generation 4; Quantum sensors | Unlocks equipment model: amphib generation 5 |
| 2 | Artillery & rocket launchers · Generation 5 | `military.arty.g5` | Artillery & rocket launchers · Generation 4; Mature semiconductor fabs | Unlocks equipment model: arty generation 5 |
| 2 | Attack helicopters · Generation 5 | `military.attackHeli.g5` | Attack helicopters · Generation 4; Lightweight alloys and composites | Unlocks equipment model: attackHeli generation 5 |
| 2 | Bombers & heavy strike · Generation 5 | `military.bomber.g5` | Bombers & heavy strike · Generation 4; Stealth | Unlocks equipment model: bomber generation 5 |
| 2 | Aircraft carriers · Generation 5 | `military.carrier.g5` | Aircraft carriers · Generation 4; Naval nuclear propulsion; Fighter aircraft · Generation 4 | Unlocks equipment model: carrier generation 5 |
| 2 | Corvettes & patrol craft · Generation 5 | `military.corvette.g5` | Corvettes & patrol craft · Generation 4; Quantum sensors | Unlocks equipment model: corvette generation 5 |
| 2 | Destroyers & frigates · Generation 5 | `military.destroyer.g5` | Destroyers & frigates · Generation 4; Quantum sensors | Unlocks equipment model: destroyer generation 5 |
| 2 | Combat drones · Generation 5 | `military.drone.g5` | Combat drones · Generation 4; Lightweight alloys and composites | Unlocks equipment model: drone generation 5 |
| 2 | Fighter aircraft · Generation 5 | `military.fighter.g5` | Fighter aircraft · Generation 4; Stealth | Unlocks equipment model: fighter generation 5 |
| 2 | Armored fighting vehicles · Generation 5 | `military.ifv.g5` | Armored fighting vehicles · Generation 4; Mature semiconductor fabs | Unlocks equipment model: ifv generation 5 |
| 2 | Military aircraft manufacturing | `military.industry.military_aircraft` | Military aircraft propulsion; Process automation | Unlocks capability: military:industry:military_aircraft |
| 2 | Military electronics and space-system manufacturing | `military.industry.military_electronics` | Integrated circuits; Metrology and quality control | Unlocks capability: military:industry:military_electronics |
| 2 | Missile and air-defense system manufacturing | `military.industry.missile_systems` | Integrated circuits; Process automation | Unlocks capability: military:industry:missile_systems |
| 2 | Military shipbuilding | `military.industry.naval_military` | CNC machine tools; Metrology and quality control | Unlocks capability: military:industry:naval_military |
| 2 | Missile launchers · Generation 5 | `military.launcher.g5` | Missile launchers · Generation 4; Ballistic re-entry | Unlocks equipment model: launcher generation 5 |
| 2 | Main battle tanks · Generation 5 | `military.mbt.g5` | Main battle tanks · Generation 4; Mature semiconductor fabs | Unlocks equipment model: mbt generation 5 |
| 2 | Ballistic & cruise missiles · Generation 5 | `military.missile.g5` | Ballistic & cruise missiles · Generation 4; Ballistic re-entry | Unlocks equipment model: missile generation 5 |
| 2 | Long-range air defense · Generation 5 | `military.sam.g5` | Long-range air defense · Generation 4; Systemic cybersecurity | Unlocks equipment model: sam generation 5 |
| 2 | Military satellites · Generation 5 | `military.satellite.g5` | Military satellites · Generation 4; Mature semiconductor fabs | Unlocks equipment model: satellite generation 5 |
| 2 | Submarines · Generation 5 | `military.sub.g5` | Submarines · Generation 4; Naval nuclear propulsion | Unlocks equipment model: sub generation 5 |
| 3 | Amphibious ships · Generation 6 | `military.amphib.g6` | Amphibious ships · Generation 5; Autonomous agents | Unlocks equipment model: amphib generation 6 |
| 3 | Artillery & rocket launchers · Generation 6 | `military.arty.g6` | Artillery & rocket launchers · Generation 5; Autonomous agents | Unlocks equipment model: arty generation 6 |
| 3 | Attack helicopters · Generation 6 | `military.attackHeli.g6` | Attack helicopters · Generation 5; Autonomous agents | Unlocks equipment model: attackHeli generation 6 |
| 3 | Bombers & heavy strike · Generation 6 | `military.bomber.g6` | Bombers & heavy strike · Generation 5; Autonomous agents | Unlocks equipment model: bomber generation 6 |
| 3 | Aircraft carriers · Generation 6 | `military.carrier.g6` | Aircraft carriers · Generation 5; Autonomous agents; Fighter aircraft · Generation 5 | Unlocks equipment model: carrier generation 6 |
| 3 | Corvettes & patrol craft · Generation 6 | `military.corvette.g6` | Corvettes & patrol craft · Generation 5; Autonomous agents | Unlocks equipment model: corvette generation 6 |
| 3 | Destroyers & frigates · Generation 6 | `military.destroyer.g6` | Destroyers & frigates · Generation 5; Autonomous agents | Unlocks equipment model: destroyer generation 6 |
| 3 | Combat drones · Generation 6 | `military.drone.g6` | Combat drones · Generation 5; Autonomous agents | Unlocks equipment model: drone generation 6 |
| 3 | Fighter aircraft · Generation 6 | `military.fighter.g6` | Fighter aircraft · Generation 5; Autonomous agents | Unlocks equipment model: fighter generation 6 |
| 3 | Armored fighting vehicles · Generation 6 | `military.ifv.g6` | Armored fighting vehicles · Generation 5; Autonomous agents | Unlocks equipment model: ifv generation 6 |
| 3 | Missile launchers · Generation 6 | `military.launcher.g6` | Missile launchers · Generation 5; Advanced ceramics | Unlocks equipment model: launcher generation 6 |
| 3 | Main battle tanks · Generation 6 | `military.mbt.g6` | Main battle tanks · Generation 5; Autonomous agents | Unlocks equipment model: mbt generation 6 |
| 3 | Ballistic & cruise missiles · Generation 6 | `military.missile.g6` | Ballistic & cruise missiles · Generation 5; Advanced ceramics | Unlocks equipment model: missile generation 6 |
| 3 | Long-range air defense · Generation 6 | `military.sam.g6` | Long-range air defense · Generation 5; Photonic integrated circuits; Advanced fission and small modular reactors | Unlocks equipment model: sam generation 6 |
| 3 | Military satellites · Generation 6 | `military.satellite.g6` | Military satellites · Generation 5; Quantum sensors | Unlocks equipment model: satellite generation 6 |
| 3 | Submarines · Generation 6 | `military.sub.g6` | Submarines · Generation 5; Autonomous agents | Unlocks equipment model: sub generation 6 |

## Strategic technologies (`strategic_technologies`, 9)

| Tier | Technology | Id | Requires | Effects |
|---|---|---|---|---|
| 1 | Uranium enrichment | `strategic_technologies.uranium_enrichment` | Generation II-III fission; Advanced ore processing | Maximum capacity +18%: Uranium |
| 2 | Ballistic re-entry | `defense_air_strategic.ballistic_reentry` | Cruise missiles; Orbital launch | Unlocks capability: military:ballistic_reentry |
| 2 | Cruise missiles | `defense_air_strategic.cruise_missiles` | Military aircraft propulsion; Mature semiconductor fabs | Unlocks capability: military:cruise_missiles |
| 2 | Stealth | `defense_air_strategic.low_observable` | Military aircraft propulsion; Lightweight alloys and composites | Unlocks capability: military:stealth |
| 2 | Naval nuclear propulsion | `defense_land_naval.naval_nuclear_propulsion` | Efficient shipbuilding; Generation II-III fission | Unlocks capability: military:naval_nuclear_propulsion |
| 2 | Early-warning networks | `strategic_technologies.early_warning_networks` | Chip design; Earth observation | Labor productivity +24%: Military electronics |
| 2 | Nuclear weapon design | `strategic_technologies.weapon_design` | Uranium enrichment; Ballistic re-entry | Maximum capacity +24%: Missiles and guided systems, Military explosives |
| 3 | Resilient nuclear command | `defense_air_strategic.nuclear_command` | Ballistic re-entry; Generation II-III fission; Systemic cybersecurity | Unlocks capability: nuclear:resilient_command |
| 3 | Autonomous deterrence | `strategic_technologies.autonomous_deterrence` | Resilient nuclear command; Autonomous agents; Military satellites · Generation 5 | Labor productivity +45%: Military electronics, Missiles and guided systems |

## Locale names with no node (not in the game's tree)

- `defense_land_naval.combined_arms`
- `defense_land_naval.armor_fire_control`
- `defense_land_naval.active_protection`
- `defense_land_naval.precision_artillery`
- `defense_land_naval.tactical_drones`
- `defense_land_naval.battlefield_network`
- `defense_land_naval.naval_architecture`
- `defense_land_naval.underwater_acoustics`
- `defense_land_naval.carrier_operations`
- `defense_land_naval.area_air_defense`
- `defense_land_naval.autonomous_subsea`
- `defense_air_strategic.advanced_radars`
- `defense_air_strategic.bvr_weapons`
- `defense_air_strategic.integrated_air_defense`
- `defense_air_strategic.electronic_warfare`
- `defense_air_strategic.ucav_swarms`
- `defense_air_strategic.hypersonics`
- `defense_air_strategic.space_c4isr`
- `strategic_technologies.directed_energy_weapons`
- `defense_air_strategic.fifth_generation_fighter`

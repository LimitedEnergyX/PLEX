/* Product identity and cited facts are separate from project load assumptions.
   Unknown load is null, never zero. DC/PoE components need a parent supply model. */
const PRODUCT_LIBRARY_REVIEWED='2026-09-07';
const PRODUCT_REFERENCES=[
  {id:'milestone-350r-r3b',name:'Milestone Husky IVO 350R',kind:'ac',revision:'Rev. 3b, January 2026',u:1,volts:[120,208,240],
   facts:'1U; 100-240 V AC. Single 450 W PSU; 1725 BTU/h maximum theoretical heat. PSU capacity is not a measured appliance load.',
   missing:'Configured AC watts, workload, drive configuration, and cord/receptacle.',source:'https://www.milestonesys.com/products/hardware/husky-hardware/vms-powerhouse/',document:'Husky IVO 350R specification sheet, Rev. 3b, p. 3',watts:null},
  {id:'milestone-700r',name:'Milestone Husky IVO 700R',kind:'ac',revision:'Rev. 3b, PowerEdge R360',u:1,volts:[120,208,240],
   facts:'1U; 100-240 V AC; dual 600 W redundant supplies; 2250 BTU/h maximum theoretical heat. Do not sum redundant PSU ratings as device draw.',
   missing:'Configured AC watts, hardware revision, recording workload, drives, and cord/receptacle.',source:'https://www.milestonesys.com/products/hardware/husky-hardware/vms-powerhouse/',document:'Husky IVO 700R specification sheet, Rev. 3b, p. 3',watts:null},
  {id:'milestone-1800r-r2b',name:'Milestone Husky IVO 1800R',kind:'ac',revision:'Rev. 2b, PowerEdge R760xd2',u:2,volts:[120,208,240],
   facts:'2U; 100-240 V AC; dual 1100 W redundant supplies. Source separates maximum theoretical and performance-test heat. Neither is a universal operating load.',
   missing:'Configured AC watts, installed drives, workload, and selected PSU/cord configuration.',source:'https://www.milestonesys.com/products/hardware/husky-hardware/vms-powerhouse/',document:'Husky IVO 1800R specification sheet, Rev. 2b, p. 3',watts:null},
  {id:'genetec-sv100',name:'Genetec Streamvault SV-100',kind:'reference',revision:'Recovered historical entry; exact revision pending',
   facts:'Recovered from the earlier PLEX library. Its 58 W and 1U values have not been verified for an exact hardware configuration.',
   missing:'Exact SKU/revision, current lifecycle status, AC adapter input, measured/design watts, and mounting arrangement.',source:'https://techdocs.genetec.com/r/en-US/StreamvaultTM-Appliance-User-Guide/Specifications-for-Streamvault',document:'Current Streamvault specification index; not verification of the historical SV-100 values',watts:null},
  {id:'genetec-sv1000e',name:'Genetec Streamvault SV-1000E series',kind:'reference',revision:'Series listed in current Genetec specification index',
   facts:'Rackmount appliance family. Electrical and physical values must match a selected SKU and hardware revision.',
   missing:'Selected SKU, PSU option, input range, configured watts, rack height, storage, and workload.',source:'https://techdocs.genetec.com/r/en-US/StreamvaultTM-Appliance-User-Guide/Specifications-for-Streamvault',document:'Streamvault specifications, updated June 2026',watts:null},
  {id:'genetec-role',name:'Genetec Security Center server role',kind:'role',revision:'Platform planning role; choose the physical server',u:2,volts:[120,208,240],
   facts:'A software role has no independent electrical rating. Count its physical host once, including any other roles sharing that host. Rack height and voltage below are editable planning inputs.',
   missing:'Physical host, dedicated/shared/virtual role allocation, workload, measured/design watts, and server configuration.',source:'https://techdocs.genetec.com/r/en-US/StreamvaultTM-Appliance-User-Guide/Specifications-for-Streamvault',document:'Genetec hardware specification index; no fixed wattage claimed for software',watts:null},
  {id:'milestone-role',name:'Milestone XProtect recording server role',kind:'role',revision:'Platform planning role; choose the physical server',u:2,volts:[120,208,240],
   facts:'Count the recording host once. Video bitrate, storage, analytics, and shared roles affect server selection. Rack height and voltage below are editable planning inputs.',
   missing:'Physical host, cameras/bitrate/retention, storage/RAID, workload, and measured/design watts.',source:'https://www.milestonesys.com/products/hardware/husky-hardware/vms-powerhouse/',document:'Milestone hardware overview; no fixed wattage claimed for software',watts:null},
  {id:'mercury-mr52-s3',name:'Mercury MR52-S3',kind:'dc',revision:'Series 3; distinguish from S3B and S4',
   facts:'12-24 V DC; published maximum primary current 550 mA. Reader output and inclusion rules need the matching installation revision. The older MR52 product page is marked no longer available for purchase.',
   missing:'Installed revision, operating voltage, reader inclusion/current, lock loads, and parent supply.',source:'https://www.mercury-security.com/wp-content/uploads/2023/10/HID_Mercury_MR52-S3_Controller_Datasheet.pdf',document:'MR52-S3 datasheet, PLT-04706, October 2019',watts:null},
  {id:'mercury-mr50',name:'Mercury MR50',kind:'dc',revision:'Legacy family; exact series required',
   facts:'Single-reader interface family. Manufacturer product page is marked no longer available for purchase. The old 120 V / 6 W entry is not a valid standalone AC load.',
   missing:'Exact series, DC voltage/current, reader allowance, and parent supply.',source:'https://www.mercury-security.com/products/mr50/',document:'MR50 manufacturer product page',watts:null},
  {id:'mercury-mr16in',name:'Mercury MR16IN',kind:'dc',revision:'Legacy input module; distinguish from MR16OUT',
   facts:'16-input interface module. Manufacturer product page is marked no longer available for purchase. Restores the specific name in place of ambiguous MR-16.',
   missing:'Exact series, DC voltage/current, active outputs, and parent supply.',source:'https://www.mercury-security.com/products/mr16in/',document:'MR16IN manufacturer product page',watts:null},
  {id:'mercury-lp1502',name:'Mercury LP1502',kind:'dc',revision:'PLT-05244 A.6, August 2024',
   facts:'12-24 V DC; 500 mA maximum primary current excludes reader and USB ports. Two reader interfaces control two physical barriers. Trace reader and lock power to their supplying outputs.',
   missing:'Selected voltage, board/reader current breakdown, lock duty/inrush, and parent supply.',source:'https://www.mercury-security.com/wp-content/uploads/2024/09/PLT-05244-A.6-Mercury-LP1502-Controller-Installation-and-Specifications.pdf',document:'LP1502 installation and specifications, A.6',watts:null},
  {id:'mercury-lp2500',name:'Mercury LP2500',kind:'dc',revision:'PLT-05245 A.4',
   facts:'12-24 V DC; 250 mA maximum primary current excludes USB. USB allowance must be handled separately when used.',
   missing:'Selected voltage, USB use, downstream modules, and parent supply.',source:'https://www.mercury-security.com/wp-content/uploads/2024/09/PLT-05245-A.4-Mercury-LP2500-Controller-Installation-and-Specifications.pdf',document:'LP2500 installation and specifications, A.4',watts:null},
  {id:'mercury-lp4502',name:'Mercury LP4502',kind:'dc',revision:'PLT-05246 A.7',
   facts:'12-24 V DC; 550 mA maximum primary current excludes reader and USB loads. The old 18 W allowance did not preserve those conditions.',
   missing:'Selected voltage, reader/USB currents, exact door configuration, and parent supply.',source:'https://www.mercury-security.com/wp-content/uploads/2024/09/PLT-05246-A.7-Mercury-LP4502-Controller-Installation-and-Specifications.pdf',document:'LP4502 installation and specifications, A.7',watts:null},
  {id:'mercury-mp1502',name:'Mercury MP1502',kind:'dc',revision:'Manufacturer datasheet published in March 2026 path',
   facts:'12-24 V DC; maximum primary current 500 mA excludes reader and USB ports. Reader allowance is up to 600 mA; USB requires the documented additional allowance.',
   missing:'Selected voltage, active peripherals, compatible platform/firmware, and parent supply.',source:'https://www.mercury-security.com/wp-content/uploads/2026/03/pacs-mercury-MP1502-ds-en.pdf',document:'Mercury MP1502 intelligent controller datasheet',watts:null},
  {id:'mercury-mr52-s4',name:'Mercury MR52-S4',kind:'dc',revision:'August 2026 datasheet and PLT-08412 A.1 installation guide conflict',
   facts:'12-24 V DC. Primary-current sources conflict: the datasheet lists 150 mA, while installation guide A.1 lists 550 mA for Revision D, both excluding readers. No current is selected until the applicable hardware revision is confirmed.',
   missing:'Manufacturer clarification of primary current and hardware revision, reader budgeting, platform compatibility, and parent supply.',source:'https://www.mercury-security.com/products/mercury-mr52-s4-reader-interface-panel/',document:'Official product page links to the conflicting datasheet and installation guide',watts:null},
  {id:'genetec-cloudlink',name:'Genetec Synergis Cloud Link',kind:'dc-poe',revision:'Current guide updated August 12, 2026; hardware generation matters',
   facts:'12 V DC nominal, 9-16 V range; 300 mA average and 600 mA maximum. Alternative PoE input is Type 1, Class 2 (6.49 W). Select one supply mode. The source notes that the 9-16 V range was not evaluated by UL.',
   missing:'Hardware generation, chosen supply mode, parent supply/switch, and installed load conditions.',source:'https://techdocs.genetec.com/r/en-US/SynergisTM-Cloud-Link-Hardware-Installation-Guide/Synergis-Cloud-Link-specifications',document:'Synergis Cloud Link hardware specifications',watts:null},
  {id:'genetec-acu222',name:'Genetec SY-ACU222 Synergis',kind:'reference',revision:'Recovered historical label; exact SKU unresolved',
   facts:'The earlier library used this label with 14 W at 120 V. This review did not establish an exact current manufacturer match or the included enclosure/supply.',
   missing:'Exact assembly SKU, included boards/supply, input rating, and product source.',source:'https://techdocs.genetec.com/r/en-US/SynergisTM-Cloud-Link-Hardware-Installation-Guide/Synergis-Cloud-Link-specifications',document:'Related platform reference only; not verification of SY-ACU222',watts:null},
  {id:'lsp-fpo75',name:'LifeSafety Power FPO75 assembly',kind:'assembly',revision:'Generation 2; select exact enclosure and voltage variant',u:0,loc:'wall',volts:[120],
   facts:'120 V input variant; nominal output 6 A at 12 V DC or 3 A at 24 V DC, subject to application/listing derating. Output capacity is not AC input. Include connected demand, losses, and charging once; verify the complete assembly against the current manual.',
   missing:'Enclosure/distribution SKU, selected DC voltage, connected loads, complete AC watts, charging allowance, and local heat.',source:'https://www.lifesafetypower.com/en/products/boards---components/power-supply-modules',document:'Generation 2 FPO module selection table',watts:null}
];

// Evidence is scoped to each field and configuration. A cited physical fact does
// not turn an unknown project input into a verified maximum or a passive zero.
const PRODUCT_LIBRARY_REVISION='2026-09-07.3';
function productEvidence(status,value,unit,source,document,applicability){
  return {status,value,unit,source,document,applicability,checkedDate:PRODUCT_LIBRARY_REVIEWED};
}
PRODUCT_REFERENCES.forEach(ref=>{
  ref.schemaVersion=2;ref.libraryId=ref.id;ref.libraryRevision=PRODUCT_LIBRARY_REVISION;ref.recordType='reference';
  const evidence=(status,value,unit,applicability,source=ref.source,document=ref.document)=>productEvidence(status,value,unit,source,document,applicability);
  ref.fieldEvidence={
    w:evidence('unknown',null,'W','Complete configured AC input has not been established. '+ref.missing),
    v:evidence('unknown',null,'V','Select operating voltage and physical supply; a supported range does not establish the installed voltage.'),
    u:evidence(ref.u==null?'unknown':ref.kind==='ac'?'manufacturer-documented':'planning-assumption',ref.u??null,'U',ref.kind==='ac'?'Rack height for the cited hardware revision.':'Mounting or host height requires selected hardware.'),
    heatW:evidence('unknown',null,'W','Local heat is not established; theoretical heat or output capacity is not configured room heat.'),
    outletType:evidence('unknown',null,'connection','Match the actual equipment input, cord, supply path, and installation.'),
    runtimePoints:evidence('not-applicable',null,'minutes','This reference does not establish UPS runtime.'),
    powerPath:evidence(['dc','dc-poe'].includes(ref.kind)?'required-parent-supply':ref.kind==='role'?'required-physical-host':'configuration-required',null,'relationship',ref.kind==='role'?'Assign roles to a physical host and count host AC input once.':['dc','dc-poe'].includes(ref.kind)?'Count AC demand at the supplying AC/DC supply or PoE switch once.':'Record the complete physical input configuration.')
  };
  if(ref.kind==='ac')ref.fieldEvidence.inputRangeV=evidence('manufacturer-documented',[100,240],'V AC','Range for the cited appliance revision.');
  if(['mercury-mr52-s3','mercury-lp1502','mercury-lp2500','mercury-lp4502','mercury-mp1502','mercury-mr52-s4'].includes(ref.id))ref.fieldEvidence.inputRangeV=evidence('manufacturer-documented',[12,24],'V DC','Nominal DC input range, with source tolerance; parent supply required.');
  const current={ 'mercury-mr52-s3':550,'mercury-lp1502':500,'mercury-lp2500':250,'mercury-lp4502':550,'mercury-mp1502':500 }[ref.id];
  if(current!=null)ref.fieldEvidence.primaryCurrentMa=evidence('manufacturer-documented',current,'mA',ref.id==='mercury-mr52-s3'?'Maximum primary current; reader inclusion requires matching installation revision.':ref.id==='mercury-lp2500'?'Maximum primary current excluding USB.':'Maximum primary current excluding reader and USB ports.');
  if(['mercury-lp1502','mercury-lp4502','mercury-mp1502'].includes(ref.id))ref.fieldEvidence.readerAdditionalCurrentMa=evidence('manufacturer-documented',600,'mA','Published additional reader-port allowance; verify per-port limits and installed reader demand.');
  if(['mercury-lp1502','mercury-lp2500','mercury-lp4502','mercury-mp1502'].includes(ref.id))ref.fieldEvidence.usbAdditionalPrimaryCurrentMa=evidence('manufacturer-documented',270,'mA','Additional primary-current allowance when the documented USB maximum is used.');
  const appliance={'milestone-350r-r3b':[450,1,1725],'milestone-700r':[600,2,2250],'milestone-1800r-r2b':[1100,2,4125]}[ref.id];
  if(appliance){
    ref.fieldEvidence.psuCapacityW=evidence('manufacturer-documented',appliance[0],'W per PSU','Power supply capacity, not measured appliance AC input.');
    ref.fieldEvidence.psuCount=evidence('manufacturer-documented',appliance[1],'count',appliance[1]===2?'Redundant supplies; do not add their capacities as device consumption.':'Single supply.');
    if(appliance[1]===2)ref.fieldEvidence.redundantFeedSizing=evidence('design-rule','full-device-load-per-path','relationship','For a configured redundant A/B system, size each independent path for full device design input plus sizing allowances. Count device input and local heat once; verify selected PSU redundancy and failure behavior.','https://i.dell.com/sites/content/shared-content/data-sheets/en/Documents/del-pdu-buyers-guide.pdf','Dell PDU Buyer\'s Guide, redundancy sizing');
    ref.fieldEvidence.theoreticalHeatBtu=evidence('manufacturer-documented',appliance[2],'BTU/h','Maximum theoretical heat in the cited sheet, not configured room heat.');
  }
  if(ref.id==='genetec-cloudlink'){
    ref.fieldEvidence.inputRangeV=evidence('manufacturer-documented',[9,16],'V DC','12 V nominal; this range was not evaluated by UL according to the source.');
    ref.fieldEvidence.averageCurrentMa=evidence('manufacturer-documented',300,'mA','DC supply mode in the current hardware guide.');
    ref.fieldEvidence.maximumCurrentMa=evidence('manufacturer-documented',600,'mA','DC supply mode; select actual hardware generation.');
    ref.fieldEvidence.poeClass=evidence('manufacturer-documented',2,'class','Alternative Type 1 PoE input, 6.49 W class allowance; not an additional DC load.');
  }
  if(ref.id==='mercury-mr52-s4'){
    ref.fieldEvidence.primaryCurrentMa=evidence('conflicting-sources',null,'mA','No selected value. Confirm installed revision with manufacturer.');
    ref.fieldEvidence.primaryCurrentMa.candidates=[
      evidence('manufacturer-documented',150,'mA','Datasheet, reader current excluded.','https://www.mercury-security.com/wp-content/uploads/2026/08/MER_25089_S4_CAM_MR52-Data-Sheet_082726_Rev-Final.pdf','MR52-S4 datasheet, August 2026, p. 2'),
      evidence('manufacturer-documented',550,'mA','Installation guide Revision D assembly, reader current excluded.','https://www.mercury-security.com/wp-content/uploads/2026/09/PLT-08412-A.1-Mercury-MR52-S4-Reader-Interface-Installation-and-Specifications.pdf','PLT-08412 A.1, September 2026, p. 14')
    ];
  }
  if(ref.id==='lsp-fpo75'){
    const manual='https://www.lifesafetypower.com/docs/im_fpo.pdf',doc='FlexPower Generation 2, P03-040 Rev A24, pp. iii and 18';
    ref.fieldEvidence.v=evidence('configuration-required',120,'V AC','Selected catalog input variant; verify board and assembly SKU.');
    ref.fieldEvidence.dcOutput12A=evidence('manufacturer-documented',6,'A','Nominal 12 V output; application/listing restrictions apply.',manual,doc);
    ref.fieldEvidence.dcOutput24A=evidence('manufacturer-documented',3,'A','Nominal 24 V output; verify complete configuration.',manual,doc);
    ref.fieldEvidence.ul2610Output12A=evidence('manufacturer-documented',4.5,'A','UL2610 application limit at 12 V; not the universal limit for all applications.',manual,doc);
    ref.fieldEvidence.inputCurrentA=evidence('manufacturer-documented',1.6,'A','Published AC input-current figure, not configured real watts or proof of power factor.',manual,doc);
    ref.fieldEvidence.chargingCurrentA=evidence('manufacturer-documented',1,'A','Maximum charge-current setting, ±10%; include charging in complete input budget.',manual,doc);
  }
});

function productCanAdd(ref){return !!ref&&['ac','role','assembly'].includes(ref.kind);}
function productDevice(ref,watts,volts,rackUnits,basis){
  if(!productCanAdd(ref))throw new Error('This component needs a parent DC supply or PoE relationship before adding it to the AC schedule.');
  if(!Number.isFinite(watts)||watts<=0)throw new Error('Enter the complete device or assembly AC input watts. Unknown input cannot be counted as zero.');
  if(!ref.volts.includes(volts))throw new Error('Choose an input voltage supported by this reference.');
  if(!Number.isFinite(rackUnits)||rackUnits<0)throw new Error('Enter a valid rack height.');
  if(!['Design allowance','Measured input','Selected configuration specification'].includes(basis))throw new Error('Choose a load basis.');
  const fieldEvidence=JSON.parse(JSON.stringify(ref.fieldEvidence));
  const inputStatus={'Design allowance':'design-allowance','Measured input':'user-reported-measurement','Selected configuration specification':'user-reported-specification'}[basis];
  fieldEvidence.w=productEvidence(inputStatus,watts,'W','Project entry',basis,'Entered complete AC input; independently verify the project measurement or configuration source.');
  fieldEvidence.v=productEvidence('project-selected',volts,'V AC','Project entry',basis,'Selected AC input within the reference choices.');
  fieldEvidence.u=productEvidence('project-selected',rackUnits,'U','Project entry',basis,'Editable physical host or assembly mounting allowance.');
  return {name:ref.name,w:watts,v:volts,u:rackUnits,loc:ref.loc||'rack',category:'Specified product input',ups:false,upsBacking:'ups',
    schemaVersion:2,libraryId:ref.libraryId,libraryRevision:ref.libraryRevision,recordType:'device',fieldEvidence,powerInputState:'powered',inputScope:'complete-input',loadFactor:1,loadFactorBasis:'Complete entered AC input; no category reduction.',
    poeC:false,poeS:false,poeP:0,poeB:0,cW:0,cVA:0,rtMin:0,runtimePoints:[],outletType:'',designBasis:'project-product-input',
    ratingsSource:basis+': '+watts+' W entered for this project. Product reference '+ref.id+', '+ref.revision+', reviewed '+PRODUCT_LIBRARY_REVIEWED+'. '+ref.document+'. '+ref.source,
    circuitNotes:ref.facts+' Project input basis: '+basis+'. Confirm: '+ref.missing+(ref.kind==='assembly'?' Complete assembly AC input already includes downstream demand. Do not add that demand again.':'')+(ref.fieldEvidence.redundantFeedSizing?' Redundant A/B: Size each feed for the full device load. Count device watts and heat once.':'')};
}

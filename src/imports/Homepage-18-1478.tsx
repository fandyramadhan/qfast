import clsx from "clsx";
import svgPaths from "./svg-k1rdyeabdw";
import imgImage4 from "figma:asset/bd1e4ea9d1f387121dd8f0f0355e75e08dd77dbe.png";
import imgImage5 from "figma:asset/13b7a9c5947347c2e970183e42a30b30b4c273c0.png";
import imgImageWithFallback from "figma:asset/c2c8dc0ae855546f43f763d30feff8648fd0fd1f.png";
import imgImageWithFallback1 from "figma:asset/cf624f9fc6a65d262cd2ca0a2278be56ff303c4f.png";
import imgImageWithFallback2 from "figma:asset/602c169f6523b3f653cfdec7016c7c4ba4a056bd.png";
import imgImageWithFallback3 from "figma:asset/0fd1f465e1c152b6e68b09029bd5a73fb7c076c8.png";
type Container4Props = {
  additionalClassNames?: string;
};

function Container4({ children, additionalClassNames = "" }: React.PropsWithChildren<Container4Props>) {
  return (
    <div className={clsx("h-[19.993px] relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.995px] items-center relative size-full">{children}</div>
    </div>
  );
}

function Container3({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex-[1_0_0] h-[50.994px] min-h-px min-w-px relative">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.997px] items-start relative size-full">{children}</div>
    </div>
  );
}

function Container2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 size-[63.992px]">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.542px] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[17.994px] pr-[18.003px] py-[0.542px] relative size-full">{children}</div>
    </div>
  );
}

function Button1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="h-[87.982px] relative shrink-0 w-[63.992px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7.994px] items-center relative size-full">{children}</div>
    </div>
  );
}
type ButtonProps = {
  additionalClassNames?: string;
};

function Button({ children, additionalClassNames = "" }: React.PropsWithChildren<ButtonProps>) {
  return (
    <div className={clsx("h-[60.978px] relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.995px] items-center pt-[7.994px] relative size-full">{children}</div>
    </div>
  );
}
type Wrapper5Props = {
  additionalClassNames?: string;
};

function Wrapper5({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper5Props>) {
  return (
    <div className={additionalClassNames}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">{children}</div>
    </div>
  );
}
type Wrapper4Props = {
  additionalClassNames?: string;
};

function Wrapper4({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper4Props>) {
  return <Wrapper5 additionalClassNames={clsx("flex-[1_0_0] min-h-px min-w-px relative", additionalClassNames)}>{children}</Wrapper5>;
}
type Wrapper3Props = {
  additionalClassNames?: string;
};

function Wrapper3({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper3Props>) {
  return <Wrapper5 additionalClassNames={clsx("relative shrink-0", additionalClassNames)}>{children}</Wrapper5>;
}

function Wrapper2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[15.996px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.996 15.996">
        {children}
      </svg>
    </div>
  );
}

function Wrapper1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[19.993px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9929 19.9929">
        {children}
      </svg>
    </div>
  );
}
type Container1Props = {
  additionalClassNames?: string;
};

function Container1({ children, additionalClassNames = "" }: React.PropsWithChildren<Container1Props>) {
  return (
    <div className={clsx("bg-white relative rounded-[24px] shrink-0 w-full", additionalClassNames)}>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[0.542px] relative size-full">{children}</div>
      </div>
      <div aria-hidden="true" className="absolute border-[0.542px] border-[rgba(226,232,240,0.5)] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function Icon6({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[27.995px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9951 27.9951">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}

function Container({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="absolute content-stretch flex h-[167.217px] items-center justify-between left-0 px-[18.932px] top-0 w-[292px]">
      <Wrapper4 additionalClassNames="h-[129.352px]">
        <div className="absolute h-[44.184px] left-0 top-0 w-[140.542px]">
          <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[22.089px] left-0 not-italic text-[22.089px] text-white top-[-0.04px] w-[140.424px]">{"Gonna Be a Good Day!"}</p>
        </div>
        <div className="absolute h-[15.772px] left-0 top-[55.97px] w-[140.542px]">
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15.778px] left-0 not-italic text-[11.045px] text-[rgba(255,255,255,0.9)] top-[0.07px] whitespace-nowrap">{"Free delivery, lower fees,"}</p>
        </div>
        <div className="absolute h-[15.772px] left-0 top-[73.29px] w-[140.542px]">
          <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[0] left-0 not-italic text-[0px] text-[11.045px] text-white top-[0.07px] whitespace-nowrap">
            <span className="leading-[15.778px]">{"10%"}</span>
            <span className="font-['Inter:Regular',sans-serif] font-normal leading-[15.778px] text-[rgba(255,255,255,0.9)]">{` cashback, pickup!`}</span>
          </p>
        </div>
        <div className="absolute bg-white h-[28.385px] left-0 rounded-[14346015px] shadow-[0px_7.889px_11.834px_0px_rgba(0,0,0,0.1),0px_3.156px_4.733px_0px_rgba(0,0,0,0.1)] top-[100.97px] w-[88.976px]">
          <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15.778px] left-[44.77px] not-italic text-[#4f46e5] text-[11.045px] text-center top-[6.37px] whitespace-nowrap">{"Order Now"}</p>
        </div>
      </Wrapper4>
      <div className="absolute flex h-[192.349px] items-center justify-center left-[167.94px] top-[-30.02px] w-[131.055px]">
        <div className="-scale-y-100 flex-none rotate-180">{children}</div>
      </div>
    </div>
  );
}

function Icon5({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[23.998px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.9982 23.9982">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <Wrapper1>
      <g id="Icon">{children}</g>
    </Wrapper1>
  );
}
type Text2Props = {
  text: string;
};

function Text2({ text }: Text2Props) {
  return (
    <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[-0.46px] not-italic text-[#64748b] text-[14px] top-[0.08px] whitespace-nowrap">{text}</p>
    </div>
  );
}

function Icon4() {
  return (
    <Wrapper2>
      <g clipPath="url(#clip0_18_1087)" id="Icon">
        <path d={svgPaths.p27318ba0} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.333" />
        <path d={svgPaths.pb444600} id="Vector_2" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.333" />
      </g>
      <defs>
        <clipPath id="clip0_18_1087">
          <rect fill="white" height="15.996" width="15.996" />
        </clipPath>
      </defs>
    </Wrapper2>
  );
}

function Icon3() {
  return (
    <Wrapper2>
      <g clipPath="url(#clip0_18_1031)" id="Icon">
        <path d={svgPaths.p265433f0} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.333" />
        <path d={svgPaths.p19fde300} id="Vector_2" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.333" />
      </g>
      <defs>
        <clipPath id="clip0_18_1031">
          <rect fill="white" height="15.996" width="15.996" />
        </clipPath>
      </defs>
    </Wrapper2>
  );
}
type Text1Props = {
  text: string;
};

function Text1({ text }: Text1Props) {
  return (
    <div className="h-[19.993px] relative shrink-0 w-full">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#64748b] text-[14px] top-[0.08px] whitespace-nowrap">{text}</p>
    </div>
  );
}
type TextProps = {
  text: string;
};

function Text({ text }: TextProps) {
  return (
    <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#64748b] text-[14px] top-[0.08px] whitespace-nowrap">{text}</p>
    </div>
  );
}
type HeadingText1Props = {
  text: string;
};

function HeadingText1({ text }: HeadingText1Props) {
  return (
    <div className="h-[27.004px] relative shrink-0 w-full">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[27px] left-0 not-italic text-[#0f172a] text-[18px] top-[0.17px] whitespace-nowrap">{text}</p>
    </div>
  );
}

function Icon2() {
  return (
    <Wrapper>
      <path d={svgPaths.p16b92b80} id="Vector" stroke="var(--stroke-0, #EF4444)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
    </Wrapper>
  );
}
type TextTextProps = {
  text: string;
  additionalClassNames?: string;
};

function TextText({ text, additionalClassNames = "" }: TextTextProps) {
  return (
    <Wrapper5 additionalClassNames={clsx("h-[19.993px] relative", additionalClassNames)}>
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[20px] left-0 not-italic text-[#0f172a] text-[14px] top-[0.08px] whitespace-nowrap">{text}</p>
    </Wrapper5>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[13.998px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9976 13.9976">
        <g clipPath="url(#clip0_18_1039)" id="Icon">
          <path d={svgPaths.p2f8a4a00} fill="var(--fill-0, #FFA500)" id="Vector" stroke="var(--stroke-0, #FFA500)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16646" />
        </g>
        <defs>
          <clipPath id="clip0_18_1039">
            <rect fill="white" height="13.9976" width="13.9976" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
type ButtonTextProps = {
  text: string;
};

function ButtonText({ text }: ButtonTextProps) {
  return (
    <div className="h-[19.993px] relative shrink-0 w-[46.701px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#4f46e5] text-[14px] text-center whitespace-nowrap">{text}</p>
      </div>
    </div>
  );
}
type HeadingTextProps = {
  text: string;
  additionalClassNames?: string;
};

function HeadingText({ text, additionalClassNames = "" }: HeadingTextProps) {
  return (
    <Wrapper5 additionalClassNames={clsx("h-[30.002px] relative shrink-0", additionalClassNames)}>
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[30px] left-0 not-italic text-[#0f172a] text-[20px] top-[-0.29px] whitespace-nowrap">{text}</p>
    </Wrapper5>
  );
}
type ImageImageProps = {
  additionalClassNames?: string;
};

function ImageImage({ additionalClassNames = "" }: ImageImageProps) {
  return (
    <div className={clsx("relative", additionalClassNames)}>
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[123.79%] left-[-17.69%] max-w-none top-[-15.93%] w-[145.23%]" src={imgImage5} />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[167.217px] overflow-clip relative shrink-0 w-full">
      <div className="absolute inset-[-6.75%_-7.5%_36.9%_67.5%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 116.8 116.8">
          <path d={svgPaths.p3b48b740} fill="var(--fill-0, white)" id="Vector" opacity="0.3" />
        </svg>
      </div>
      <div className="absolute inset-[45.63%_5%_1.98%_65%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 87.6 87.6">
          <path d={svgPaths.p742b060} fill="var(--fill-0, white)" id="Vector" opacity="0.2" />
        </svg>
      </div>
    </div>
  );
}

export default function Homepage() {
  return (
    <div className="bg-[#f5f4f7] relative size-full" data-name="homepage">
      <div className="absolute bg-white bottom-[0.49px] content-stretch flex flex-col h-[77.507px] items-start left-0 pt-[8.536px] px-[7.994px] w-[402.127px]" data-name="BottomNavigation">
        <div aria-hidden="true" className="absolute border-[#e2e8f0] border-solid border-t-[0.542px] inset-0 pointer-events-none shadow-[0px_25px_50px_0px_rgba(0,0,0,0.25)]" />
        <div className="h-[60.978px] relative shrink-0 w-full" data-name="Container">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center justify-between pl-[14.954px] pr-[14.988px] relative size-full">
              <Button additionalClassNames="w-[63.992px]">
                <div className="relative shrink-0 size-[24px]" data-name="lucide:store">
                  <div className="absolute inset-[8.33%_8.32%_12.5%_8.33%]" data-name="Group">
                    <div className="absolute inset-[-5.26%_-5%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0045 21">
                        <g id="Group">
                          <path d={svgPaths.p142b1b00} id="Vector" stroke="var(--stroke-0, #4F46E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                          <path d={svgPaths.p2969bb80} id="Vector_2" stroke="var(--stroke-0, #4F46E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
                <Wrapper3 additionalClassNames="h-[14.997px] w-[28.241px]">
                  <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[14.5px] not-italic text-[#4f46e5] text-[10px] text-center top-[0.08px] whitespace-nowrap">Home</p>
                </Wrapper3>
              </Button>
              <Button additionalClassNames="w-[64.644px]">
                <div className="relative shrink-0 size-[24px]" data-name="streamline-flex:script-2">
                  <div className="absolute inset-[7.14%_9.03%_7.14%_9.04%]" data-name="Group">
                    <div className="absolute inset-[-4.86%_-5.09%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.6632 22.5726">
                        <g id="Group">
                          <path d={svgPaths.p22d3bd80} id="Vector" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                          <path d={svgPaths.p152df280} id="Vector_2" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
                <Wrapper3 additionalClassNames="h-[14.997px] w-[32.652px]">
                  <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[16.5px] not-italic text-[#94a3b8] text-[10px] text-center top-[0.08px] whitespace-nowrap">Orders</p>
                </Wrapper3>
              </Button>
              <Button additionalClassNames="w-[73.815px]">
                <Icon5>
                  <path d={svgPaths.p316dba80} id="Vector" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99985" />
                  <path d="M3 3V8H8" id="Vector_2" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99985" />
                  <path d={svgPaths.p39276200} id="Vector_3" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99985" />
                </Icon5>
                <Wrapper3 additionalClassNames="h-[14.997px] w-[41.823px]">
                  <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[21.5px] not-italic text-[#94a3b8] text-[10px] text-center top-[0.08px] whitespace-nowrap">History</p>
                </Wrapper3>
              </Button>
              <Button additionalClassNames="w-[63.992px]">
                <Icon5>
                  <path d={svgPaths.p3659fa00} id="Vector" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99985" />
                  <path d={svgPaths.pec29b0} id="Vector_2" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99985" />
                </Icon5>
                <Wrapper3 additionalClassNames="h-[14.997px] w-[30.866px]">
                  <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[15.5px] not-italic text-[#94a3b8] text-[10px] text-center top-[0.08px] whitespace-nowrap">Profile</p>
                </Wrapper3>
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#f8fafc] content-stretch flex flex-col h-[874.707px] items-start left-0 top-0" data-name="Body">
        <div className="bg-white h-[1845.171px] relative shadow-[0px_25px_50px_0px_rgba(0,0,0,0.25)] shrink-0 w-[402.127px]" data-name="App">
          <div className="absolute bg-[#f8fafc] h-[1845.171px] left-0 top-0 w-[402.127px]" data-name="HomeScreen">
            <div className="absolute content-stretch flex flex-col gap-[15.996px] h-[109.059px] items-start left-0 px-[15.996px] top-[48px] w-[402.127px]" data-name="Container">
              <div className="h-[39.994px] relative shrink-0 w-full" data-name="Container">
                <div className="absolute left-[330.14px] size-[39.994px] top-0" data-name="Container">
                  <div className="absolute bg-white content-stretch flex items-center justify-center left-0 px-[10.001px] py-[0.542px] rounded-[16px] size-[39.994px] top-0" data-name="Container">
                    <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.542px] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
                    <Wrapper>
                      <path d={svgPaths.p362a8a00} id="Vector" stroke="var(--stroke-0, #0F172A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
                    </Wrapper>
                  </div>
                  <div className="absolute bg-[#4f46e5] content-stretch flex items-center justify-center left-[24px] px-[6.766px] py-[1.626px] rounded-[18184800px] size-[19.993px] top-[-4px]" data-name="Container">
                    <div aria-hidden="true" className="absolute border-[1.626px] border-solid border-white inset-0 pointer-events-none rounded-[18184800px]" />
                    <Wrapper3 additionalClassNames="h-[14.997px] w-[6.461px]">
                      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[15px] left-0 not-italic text-[10px] text-white top-[0.08px] whitespace-nowrap">3</p>
                    </Wrapper3>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[-0.46px] top-[-0.35px] w-[215.913px]">
                  <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#64748b] text-[14px] w-full">Location</p>
                  <div className="content-stretch flex gap-[5.995px] h-[23.99px] items-center relative shrink-0 w-full" data-name="Container">
                    <Wrapper2>
                      <g clipPath="url(#clip0_18_1083)" id="Icon">
                        <path d={svgPaths.p27318ba0} id="Vector" stroke="var(--stroke-0, #0F172A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66625" />
                        <path d={svgPaths.pb444600} id="Vector_2" stroke="var(--stroke-0, #0F172A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66625" />
                      </g>
                      <defs>
                        <clipPath id="clip0_18_1083">
                          <rect fill="white" height="15.996" width="15.996" />
                        </clipPath>
                      </defs>
                    </Wrapper2>
                    <Wrapper4 additionalClassNames="h-[23.99px]">
                      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-0 not-italic text-[#0f172a] text-[16px] top-[-0.83px] whitespace-nowrap">Al Safa Street, Al Wasi</p>
                    </Wrapper4>
                    <Wrapper2>
                      <g id="Icon">
                        <path d={svgPaths.p12ec6200} id="Vector" stroke="var(--stroke-0, #0F172A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.333" />
                      </g>
                    </Wrapper2>
                  </div>
                </div>
              </div>
              <div className="h-[53.069px] relative shrink-0 w-full" data-name="Container">
                <div className="absolute bg-[#4f46e5] content-stretch flex items-center justify-center left-[317px] pl-[13.998px] pr-[14.006px] rounded-[16px] shadow-[0px_10px_15px_0px_rgba(79,70,229,0.3),0px_4px_6px_0px_rgba(79,70,229,0.3)] size-[53px] top-[0.01px]" data-name="Button">
                  <Wrapper1>
                    <g clipPath="url(#clip0_18_1068)" id="Icon">
                      <path d="M17.4938 3.33215H11.6625" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
                      <path d="M8.33037 3.33215H2.49911" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
                      <path d="M17.4938 9.99644H9.99644" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
                      <path d="M6.66429 9.99644H2.49911" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
                      <path d="M17.4938 16.6607H13.3286" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
                      <path d="M9.99644 16.6607H2.49911" id="Vector_6" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
                      <path d="M11.6625 1.66607V4.99822" id="Vector_7" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
                      <path d="M6.66429 8.33037V11.6625" id="Vector_8" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
                      <path d="M13.3286 14.9947V18.3268" id="Vector_9" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
                    </g>
                    <defs>
                      <clipPath id="clip0_18_1068">
                        <rect fill="white" height="19.9929" width="19.9929" />
                      </clipPath>
                    </defs>
                  </Wrapper1>
                </div>
                <div className="absolute h-[53.069px] left-0 top-0 w-[310.139px]" data-name="Container">
                  <div className="absolute bg-white h-[53.069px] left-0 rounded-[16px] top-0 w-[310.139px]" data-name="Text Input">
                    <div className="content-stretch flex items-center overflow-clip pl-[48px] pr-[16px] py-[14px] relative rounded-[inherit] size-full">
                      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#94a3b8] text-[16px] whitespace-nowrap">Search</p>
                    </div>
                    <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.542px] border-solid inset-0 pointer-events-none rounded-[16px]" />
                  </div>
                  <div className="absolute content-stretch flex h-[53.069px] items-center left-[16px] top-0 w-[19.993px]" data-name="Container">
                    <div className="flex-[1_0_0] h-[19.993px] min-h-px min-w-px relative" data-name="Icon">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
                        <div className="absolute inset-[12.5%_20.83%_20.83%_12.5%]" data-name="Vector">
                          <div className="absolute inset-[-6.25%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9947 14.9947">
                              <path d={svgPaths.p2a92dd00} id="Vector" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
                            </svg>
                          </div>
                        </div>
                        <div className="absolute inset-[69.58%_12.5%_12.5%_69.58%]" data-name="Vector">
                          <div className="absolute inset-[-23.26%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.24813 5.24813">
                              <path d={svgPaths.p33115c00} id="Vector" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66607" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="-translate-x-1/2 absolute content-stretch flex gap-[15px] items-center left-[calc(50%-0.33px)] top-[173.05px]">
              <div className="bg-gradient-to-b from-[#4f46e5] h-[167.217px] overflow-clip relative rounded-[18.934px] shadow-[0px_15.778px_19.723px_-3.945px_rgba(97,95,255,0.3),0px_6.311px_7.889px_-4.733px_rgba(97,95,255,0.3)] shrink-0 to-[#6366f1] w-[292px]" data-name="Container">
                <div className="absolute content-stretch flex flex-col h-[167.217px] items-start left-0 opacity-10 top-0 w-[292px]" data-name="Container">
                  <Icon />
                </div>
                <Container>
                  <div className="h-[192.349px] relative w-[131.055px]" data-name="image 4">
                    <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
                  </div>
                </Container>
              </div>
              <div className="bg-gradient-to-b from-[#4f46e5] h-[182.948px] overflow-clip relative rounded-[20.715px] shadow-[0px_17.262px_21.578px_-4.316px_rgba(97,95,255,0.3),0px_6.905px_8.631px_-5.179px_rgba(97,95,255,0.3)] shrink-0 to-[#6366f1] w-[319.471px]" data-name="Container">
                <div className="absolute content-stretch flex flex-col h-[182.948px] items-start left-0 opacity-10 top-0 w-[319.471px]" data-name="Container">
                  <div className="h-[182.948px] overflow-clip relative shrink-0 w-full" data-name="Icon">
                    <div className="absolute inset-[-6.75%_-7.5%_36.9%_67.5%]" data-name="Vector">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 127.788 127.788">
                        <path d={svgPaths.p34b95640} fill="var(--fill-0, white)" id="Vector" opacity="0.3" />
                      </svg>
                    </div>
                    <div className="absolute inset-[45.63%_5%_1.98%_65%]" data-name="Vector">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 95.8413 95.8413">
                        <path d={svgPaths.p27aaf800} fill="var(--fill-0, white)" id="Vector" opacity="0.2" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex h-[182.948px] items-center justify-between left-0 px-[20.713px] top-0 w-[319.471px]" data-name="Container">
                  <Wrapper4 additionalClassNames="h-[141.522px]">
                    <div className="absolute h-[48.341px] left-0 top-0 w-[153.764px]" data-name="Heading 3">
                      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[24.167px] left-[0.01px] not-italic text-[24.167px] text-white top-[-0.04px] w-[153.635px]">Gonna Be a Good Day!</p>
                    </div>
                    <div className="absolute h-[17.256px] left-0 top-[61.24px] w-[153.764px]" data-name="Paragraph">
                      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.262px] left-0 not-italic text-[12.084px] text-[rgba(255,255,255,0.9)] top-[0.07px] whitespace-nowrap">Free delivery, lower fees,</p>
                    </div>
                    <div className="absolute h-[17.256px] left-0 top-[80.18px] w-[153.764px]" data-name="Paragraph">
                      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[0] left-0 not-italic text-[0px] text-[12.084px] text-white top-[0.07px] whitespace-nowrap">
                        <span className="leading-[17.262px]">10%</span>
                        <span className="font-['Inter:Regular',sans-serif] font-normal leading-[17.262px] text-[rgba(255,255,255,0.9)]">{` cashback, pickup!`}</span>
                      </p>
                    </div>
                    <div className="absolute bg-white h-[31.055px] left-0 rounded-[15695669px] shadow-[0px_8.631px_12.947px_0px_rgba(0,0,0,0.1),0px_3.452px_5.179px_0px_rgba(0,0,0,0.1)] top-[110.47px] w-[97.347px]" data-name="Button">
                      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[17.262px] left-[48.76px] not-italic text-[#4f46e5] text-[12.084px] text-center top-[6.97px] whitespace-nowrap">Order Now</p>
                    </div>
                  </Wrapper4>
                  <div className="absolute flex h-[210.445px] items-center justify-center left-[183.74px] top-[-32.84px] w-[143.385px]">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <ImageImage additionalClassNames="h-[210.445px] w-[143.385px]" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-b from-[#4f46e5] h-[167.217px] overflow-clip relative rounded-[18.934px] shadow-[0px_15.778px_19.723px_-3.945px_rgba(97,95,255,0.3),0px_6.311px_7.889px_-4.733px_rgba(97,95,255,0.3)] shrink-0 to-[#6366f1] w-[292px]" data-name="Container">
                <div className="absolute content-stretch flex flex-col h-[167.217px] items-start left-0 opacity-10 top-0 w-[292px]" data-name="Container">
                  <Icon />
                </div>
                <Container>
                  <ImageImage additionalClassNames="h-[192.349px] w-[131.055px]" />
                </Container>
              </div>
            </div>
            <div className="absolute content-stretch flex flex-col gap-[15.996px] h-[133.98px] items-start left-0 top-[409.01px] w-[402.127px]" data-name="Container">
              <div className="h-[30.002px] relative shrink-0 w-full" data-name="Container">
                <div className="flex flex-row items-center size-full">
                  <div className="content-stretch flex items-center justify-between px-[15.996px] relative size-full">
                    <HeadingText text="Categories" additionalClassNames="w-[107.12px]" />
                    <ButtonText text="See All" />
                  </div>
                </div>
              </div>
              <div className="h-[87.982px] relative shrink-0 w-full" data-name="Container">
                <div className="overflow-clip rounded-[inherit] size-full">
                  <div className="content-stretch flex gap-[15.996px] items-start pl-[15.996px] relative size-full">
                    <Button1>
                      <div className="bg-[#4f46e5] relative rounded-[16px] shadow-[0px_1px_3px_0px_rgba(97,95,255,0.3),0px_1px_2px_0px_rgba(97,95,255,0.3)] shrink-0 size-[63.992px]" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[17.994px] pr-[18.003px] relative size-full">
                          <Icon6>
                            <path d={svgPaths.pe77c680} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                            <path d="M3.49939 6.99878H24.4957" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                            <path d={svgPaths.p3e020a00} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                          </Icon6>
                        </div>
                      </div>
                      <Wrapper3 additionalClassNames="h-[15.996px] w-[14.556px]">
                        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[7.5px] not-italic text-[#4f46e5] text-[12px] text-center top-[0.54px] whitespace-nowrap">All</p>
                      </Wrapper3>
                    </Button1>
                    <Button1>
                      <Container2>
                        <Icon6>
                          <path d={svgPaths.p1a94fc80} id="Vector" stroke="var(--stroke-0, #4F46E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                          <path d="M8.16524 2.33293V25.6622" id="Vector_2" stroke="var(--stroke-0, #4F46E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                          <path d={svgPaths.p8c56a60} id="Vector_3" stroke="var(--stroke-0, #4F46E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                        </Icon6>
                      </Container2>
                      <Wrapper3 additionalClassNames="h-[15.996px] w-[28.562px]">
                        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[14.5px] not-italic text-[#64748b] text-[12px] text-center top-[0.54px] whitespace-nowrap">Food</p>
                      </Wrapper3>
                    </Button1>
                    <Button1>
                      <Container2>
                        <Icon6>
                          <path d="M11.6646 2.33293V4.66585" id="Vector" stroke="var(--stroke-0, #4F46E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                          <path d="M16.3305 2.33293V4.66585" id="Vector_2" stroke="var(--stroke-0, #4F46E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                          <path d={svgPaths.pebdae0} id="Vector_3" stroke="var(--stroke-0, #4F46E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                          <path d="M6.99878 2.33293V4.66585" id="Vector_4" stroke="var(--stroke-0, #4F46E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                        </Icon6>
                      </Container2>
                      <Wrapper3 additionalClassNames="h-[15.996px] w-[38.453px]">
                        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[19.5px] not-italic text-[#64748b] text-[12px] text-center top-[0.54px] whitespace-nowrap">Coffee</p>
                      </Wrapper3>
                    </Button1>
                    <Button1>
                      <Container2>
                        <Icon6>
                          <path d={svgPaths.p1c911bd0} id="Vector" stroke="var(--stroke-0, #4F46E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                        </Icon6>
                      </Container2>
                      <Wrapper3 additionalClassNames="h-[15.996px] w-[32.009px]">
                        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[16px] not-italic text-[#64748b] text-[12px] text-center top-[0.54px] whitespace-nowrap">Clinic</p>
                      </Wrapper3>
                    </Button1>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute content-stretch flex flex-col gap-[15.996px] h-[1182.188px] items-start left-0 px-[15.996px] top-[566.99px] w-[402.127px]" data-name="Container">
              <div className="h-[30.002px] relative shrink-0 w-full" data-name="Container">
                <div className="flex flex-row items-center size-full">
                  <div className="content-stretch flex items-center justify-between relative size-full">
                    <HeadingText text="Picks For You" additionalClassNames="w-[131.152px]" />
                    <ButtonText text="See All" />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[15.996px] h-[1136.19px] items-start relative shrink-0 w-full" data-name="Container">
                <Container1 additionalClassNames="h-[258px]">
                  <div className="h-[159.994px] overflow-clip relative shrink-0 w-full" data-name="HomeScreen">
                    <div className="absolute h-[160px] left-[0.46px] top-[0.47px] w-[369px]" data-name="ImageWithFallback">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img alt="" className="absolute h-[153.77%] left-[-0.13%] max-w-none top-[-27.18%] w-[100.01%]" src={imgImageWithFallback} />
                      </div>
                    </div>
                    <div className="absolute bg-[rgba(255,255,255,0.95)] content-stretch flex gap-[3.997px] h-[31.984px] items-center left-[12px] px-[9.992px] rounded-[28px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] top-[12px] w-[59.437px]" data-name="Container">
                      <Icon1 />
                      <TextText text="4.7" additionalClassNames="flex-[1_0_0] min-h-px min-w-px" />
                    </div>
                    <div className="absolute bg-[rgba(255,255,255,0.95)] content-stretch flex items-center justify-center left-[321.05px] px-[8.002px] rounded-[28px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] size-[35.997px] top-[12px]" data-name="Button">
                      <Icon2 />
                    </div>
                  </div>
                  <div className="absolute bg-white content-stretch flex flex-col gap-[7.994px] h-[133px] items-start left-px pt-[15.996px] px-[15.996px] rounded-[24px] top-[138.01px] w-[369px]" data-name="HomeScreen">
                    <div className="content-stretch flex h-[50.994px] items-start justify-between relative shrink-0 w-full" data-name="Container">
                      <Container3>
                        <HeadingText1 text="Starbucks Downtown" />
                        <Text1 text="By Coffee" />
                      </Container3>
                    </div>
                    <div className="content-stretch flex gap-[15.996px] h-[19.993px] items-center relative shrink-0 w-full" data-name="Container">
                      <Container4 additionalClassNames="w-[58.166px]">
                        <Icon3 />
                        <div className="flex-[1_0_0] h-[19.993px] min-h-px min-w-px relative" data-name="Text">
                          <Text text="5 min" />
                        </div>
                      </Container4>
                      <div className="h-[19.993px] relative shrink-0 w-[7.875px]" data-name="Text">
                        <Text text="•" />
                      </div>
                      <Container4 additionalClassNames="w-[85.112px]">
                        <Icon4 />
                        <div className="h-[19.993px] relative shrink-0 w-[63.12px]" data-name="Text">
                          <Text text="By 1.2 km" />
                        </div>
                      </Container4>
                    </div>
                  </div>
                </Container1>
                <Container1 additionalClassNames="h-[272.05px]">
                  <div className="h-[159.994px] overflow-clip relative shrink-0 w-full" data-name="HomeScreen">
                    <div className="absolute h-[159.994px] left-0 top-0 w-[369.051px]" data-name="ImageWithFallback">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageWithFallback1} />
                    </div>
                    <div className="absolute bg-[rgba(255,255,255,0.95)] content-stretch flex gap-[3.997px] h-[31.984px] items-center left-[12px] pl-[9.992px] rounded-[28px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] top-[12px] w-[60.368px]" data-name="Container">
                      <Icon1 />
                      <TextText text="4.8" additionalClassNames="shrink-0 w-[22.389px]" />
                    </div>
                    <div className="absolute bg-[rgba(255,255,255,0.95)] content-stretch flex items-center justify-center left-[321.05px] px-[8.002px] rounded-[28px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] size-[35.997px] top-[12px]" data-name="Button">
                      <Icon2 />
                    </div>
                  </div>
                  <div className="absolute bg-white content-stretch flex flex-col gap-[7.994px] h-[115px] items-start left-px pt-[15.996px] px-[15.996px] rounded-[24px] top-[139.02px] w-[369px]" data-name="HomeScreen">
                    <div className="content-stretch flex h-[50.994px] items-start justify-between relative shrink-0 w-full" data-name="Container">
                      <Container3>
                        <div className="h-[27.004px] relative shrink-0 w-full" data-name="Heading 3">
                          <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[27px] left-[-0.46px] not-italic text-[#0f172a] text-[18px] top-[0.17px] whitespace-nowrap">The Ivy Restaurant</p>
                        </div>
                        <div className="h-[19.993px] relative shrink-0 w-full" data-name="Paragraph">
                          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[-0.46px] not-italic text-[#64748b] text-[14px] top-[0.08px] whitespace-nowrap">By Food</p>
                        </div>
                      </Container3>
                    </div>
                    <div className="content-stretch flex gap-[15.996px] h-[19.993px] items-center relative shrink-0 w-full" data-name="Container">
                      <Container4 additionalClassNames="w-[67.21px]">
                        <Wrapper2>
                          <g clipPath="url(#clip0_18_1022)" id="Icon">
                            <path d={svgPaths.pb7ae780} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.333" />
                            <path d={svgPaths.p2efb4c40} id="Vector_2" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.333" />
                          </g>
                          <defs>
                            <clipPath id="clip0_18_1022">
                              <rect fill="white" height="15.996" width="15.996" />
                            </clipPath>
                          </defs>
                        </Wrapper2>
                        <div className="flex-[1_0_0] h-[19.993px] min-h-px min-w-px relative" data-name="Text">
                          <Text2 text="45 min" />
                        </div>
                      </Container4>
                      <div className="h-[19.993px] relative shrink-0 w-[7.875px]" data-name="Text">
                        <Text2 text="•" />
                      </div>
                      <Container4 additionalClassNames="w-[87.525px]">
                        <Wrapper2>
                          <g clipPath="url(#clip0_18_1018)" id="Icon">
                            <path d={svgPaths.ped88780} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.333" />
                            <path d={svgPaths.p157ac200} id="Vector_2" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.333" />
                          </g>
                          <defs>
                            <clipPath id="clip0_18_1018">
                              <rect fill="white" height="15.996" width="15.996" />
                            </clipPath>
                          </defs>
                        </Wrapper2>
                        <div className="flex-[1_0_0] h-[19.993px] min-h-px min-w-px relative" data-name="Text">
                          <Text2 text="By 2.5 km" />
                        </div>
                      </Container4>
                    </div>
                  </div>
                </Container1>
                <Container1 additionalClassNames="h-[272.05px]">
                  <div className="h-[159.994px] overflow-clip relative shrink-0 w-full" data-name="HomeScreen">
                    <div className="absolute h-[159.994px] left-0 top-0 w-[369.051px]" data-name="ImageWithFallback">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageWithFallback2} />
                    </div>
                    <div className="absolute bg-[rgba(255,255,255,0.95)] content-stretch flex gap-[3.997px] h-[31.984px] items-center left-[12px] px-[9.992px] rounded-[28px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] top-[12px] w-[60.343px]" data-name="Container">
                      <Icon1 />
                      <TextText text="4.6" additionalClassNames="flex-[1_0_0] min-h-px min-w-px" />
                    </div>
                    <div className="absolute bg-[rgba(255,255,255,0.95)] content-stretch flex items-center justify-center left-[321.05px] px-[8.002px] rounded-[28px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] size-[35.997px] top-[12px]" data-name="Button">
                      <Icon2 />
                    </div>
                  </div>
                  <div className="absolute bg-white content-stretch flex flex-col gap-[7.994px] h-[117px] items-start left-[0.54px] pt-[15.996px] px-[15.996px] rounded-[24px] top-[135.97px] w-[369px]" data-name="HomeScreen">
                    <div className="content-stretch flex h-[50.994px] items-start justify-between relative shrink-0 w-full" data-name="Container">
                      <Container3>
                        <HeadingText1 text="Bubble Bliss Tea House" />
                        <Text1 text="By Coffee" />
                      </Container3>
                    </div>
                    <div className="content-stretch flex gap-[15.996px] h-[19.993px] items-center relative shrink-0 w-full" data-name="Container">
                      <Container4 additionalClassNames="w-[58.522px]">
                        <Icon3 />
                        <div className="h-[19.993px] relative shrink-0 w-[36.531px]" data-name="Text">
                          <Text text="8 min" />
                        </div>
                      </Container4>
                      <div className="h-[19.993px] relative shrink-0 w-[7.875px]" data-name="Text">
                        <Text text="•" />
                      </div>
                      <Container4 additionalClassNames="w-[87.703px]">
                        <Icon4 />
                        <div className="flex-[1_0_0] h-[19.993px] min-h-px min-w-px relative" data-name="Text">
                          <Text text="By 0.8 km" />
                        </div>
                      </Container4>
                    </div>
                  </div>
                </Container1>
                <div className="bg-white h-[272.05px] relative rounded-[24px] shrink-0 w-full" data-name="Container">
                  <div className="overflow-clip relative rounded-[inherit] size-full">
                    <div className="absolute h-[159.994px] left-[0.54px] overflow-clip top-[0.54px] w-[369.051px]" data-name="HomeScreen">
                      <div className="absolute h-[159.994px] left-0 top-0 w-[369.051px]" data-name="ImageWithFallback">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageWithFallback3} />
                      </div>
                      <div className="absolute bg-[rgba(255,255,255,0.95)] content-stretch flex gap-[3.997px] h-[31.984px] items-center left-[12px] px-[9.992px] rounded-[28px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] top-[12px] w-[60.571px]" data-name="Container">
                        <Icon1 />
                        <TextText text="4.9" additionalClassNames="flex-[1_0_0] min-h-px min-w-px" />
                      </div>
                      <div className="absolute bg-[rgba(255,255,255,0.95)] content-stretch flex items-center justify-center left-[321.05px] px-[8.002px] rounded-[28px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] size-[35.997px] top-[12px]" data-name="Button">
                        <Icon2 />
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch flex flex-col gap-[7.994px] h-[117px] items-start left-px pt-[15.996px] px-[15.996px] rounded-[24px] top-[135.92px] w-[369px]" data-name="HomeScreen">
                      <div className="content-stretch flex h-[50.994px] items-start justify-between relative shrink-0 w-full" data-name="Container">
                        <Container3>
                          <HeadingText1 text="City Health Clinic" />
                          <Text1 text="By Clinic" />
                        </Container3>
                      </div>
                      <div className="content-stretch flex gap-[15.996px] h-[19.993px] items-center relative shrink-0 w-full" data-name="Container">
                        <Container4 additionalClassNames="w-[66.702px]">
                          <Icon3 />
                          <div className="flex-[1_0_0] h-[19.993px] min-h-px min-w-px relative" data-name="Text">
                            <Text text="25 min" />
                          </div>
                        </Container4>
                        <div className="h-[19.993px] relative shrink-0 w-[7.875px]" data-name="Text">
                          <Text text="•" />
                        </div>
                        <Container4 additionalClassNames="w-[87.745px]">
                          <Icon4 />
                          <div className="flex-[1_0_0] h-[19.993px] min-h-px min-w-px relative" data-name="Text">
                            <Text text="By 3.2 km" />
                          </div>
                        </Container4>
                      </div>
                    </div>
                  </div>
                  <div aria-hidden="true" className="absolute border-[0.542px] border-[rgba(226,232,240,0.5)] border-solid inset-0 pointer-events-none rounded-[24px]" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents left-0 top-0" data-name="head">
            <div className="absolute bg-[rgba(255,255,255,0)] h-[29.891px] left-0 top-0 w-[402px]" />
            <div className="absolute contents left-0 top-[2.72px]" data-name="head">
              <div className="absolute contents left-0 top-[2.72px]" data-name="status bar content">
                <div className="absolute h-[23.551px] left-0 top-[2.72px] w-[402px]" data-name="bounds">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                    <g id="bounds" />
                  </svg>
                </div>
                <div className="absolute h-[11.667px] left-[322.38px] top-[9.52px] w-[15.536px]" data-name="wifi">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.5362 11.6667">
                    <g id="wifi">
                      <mask height="12" id="mask0_18_1000" maskUnits="userSpaceOnUse" style={{ maskType: "luminance" }} width="16" x="0" y="0">
                        <path clipRule="evenodd" d={svgPaths.p1ae4f380} fill="var(--fill-0, white)" fillRule="evenodd" id="wifi mask" />
                      </mask>
                      <g mask="url(#mask0_18_1000)">
                        <path clipRule="evenodd" d={svgPaths.p1b99c080} fill="var(--fill-0, #757575)" fillOpacity="0.38" fillRule="evenodd" id="Shape" />
                        <path clipRule="evenodd" d={svgPaths.p1990b200} fill="var(--fill-0, #4D4D4D)" fillRule="evenodd" id="Shape_2" />
                        <path clipRule="evenodd" d={svgPaths.p357a4600} fill="var(--fill-0, #4D4D4D)" fillRule="evenodd" id="Shape_3" />
                        <path clipRule="evenodd" d={svgPaths.p176a9f50} fill="var(--fill-0, #4D4D4D)" fillRule="evenodd" id="Oval" />
                      </g>
                    </g>
                  </svg>
                </div>
                <div className="absolute contents left-[19.3px] top-[7.45px]" data-name="time">
                  <p className="absolute font-['Roboto:Regular',sans-serif] font-normal h-[15px] leading-[normal] left-[19.3px] opacity-90 text-[#4d4d4d] text-[13px] top-[7.45px] w-[52.528px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                    12:30
                  </p>
                </div>
              </div>
              <div className="absolute h-[11.667px] left-[371.9px] top-[9.52px] w-[11.652px]" data-name="battery-40">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6522 11.6667">
                  <g id="battery-40">
                    <path d={svgPaths.p38fb6900} fill="var(--fill-0, #4D4D4D)" id="Vector" />
                  </g>
                </svg>
              </div>
              <div className="absolute h-[14.583px] left-[347.62px] top-[8.55px] w-[14.565px]" data-name="signal-cellular-3">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5652 14.5833">
                  <g id="signal-cellular-3">
                    <path d={svgPaths.p26257880} fill="var(--fill-0, #4D4D4D)" id="Vector" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
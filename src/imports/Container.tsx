import clsx from "clsx";
import svgPaths from "./svg-6o24t2o3sj";

function Button({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-white h-[87.982px] relative rounded-[100px] shrink-0">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7px] h-full items-center p-[4.5px] relative">{children}</div>
    </div>
  );
}
type Container1Props = {
  additionalClassNames?: string;
};

function Container1({ children, additionalClassNames = "" }: React.PropsWithChildren<Container1Props>) {
  return (
    <div className={clsx("relative rounded-[100px] shadow-[0px_1px_3px_0px_rgba(97,95,255,0.3),0px_1px_2px_0px_rgba(97,95,255,0.3)] shrink-0 size-[50px]", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[17.994px] pr-[18.003px] relative size-full">{children}</div>
    </div>
  );
}
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">{children}</div>
    </div>
  );
}

function Icon({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[27.995px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9951 27.9951">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}
type TextTextProps = {
  text: string;
};

function TextText({ text }: TextTextProps) {
  return (
    <Wrapper additionalClassNames="h-[15.996px] w-[14.556px]">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[7.5px] not-italic text-[#64748b] text-[12px] text-center top-[0.54px] whitespace-nowrap">{text}</p>
    </Wrapper>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[15.996px] items-start relative size-full" data-name="Container">
      <div className="h-[30.002px] relative shrink-0 w-full" data-name="Container">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center justify-between px-[15.996px] relative size-full">
            <Wrapper additionalClassNames="h-[30.002px] w-[107.12px]">
              <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[30px] left-0 not-italic text-[#0f172a] text-[20px] top-[-0.29px] whitespace-nowrap">Categories</p>
            </Wrapper>
            <div className="h-[19.993px] relative shrink-0 w-[46.701px]" data-name="Button">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#4f46e5] text-[14px] text-center whitespace-nowrap">See All</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[15.996px] h-[87.982px] items-start overflow-clip pl-[15.996px] relative shrink-0 w-[402.127px]" data-name="Container">
        <div className="bg-[#4f46e5] h-[87.982px] relative rounded-[100px] shrink-0" data-name="Button">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-center justify-between p-[4px] relative">
            <Wrapper additionalClassNames="h-[15.996px] w-[14.556px]">
              <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[7.5px] not-italic text-[12px] text-center text-white top-[0.54px] whitespace-nowrap">All</p>
            </Wrapper>
            <Container1 additionalClassNames="bg-white">
              <Icon>
                <path d={svgPaths.pe77c680} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                <path d="M3.49939 6.99878H24.4957" id="Vector_2" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
                <path d={svgPaths.p3e020a00} id="Vector_3" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
              </Icon>
            </Container1>
          </div>
        </div>
        <Button>
          <Container1 additionalClassNames="bg-[#4f46e5]">
            <Icon>
              <path d={svgPaths.p1a94fc80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
              <path d="M8.16524 2.33293V25.6622" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
              <path d={svgPaths.p8c56a60} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
            </Icon>
          </Container1>
          <TextText text="Food" />
        </Button>
        <Button>
          <Container1 additionalClassNames="bg-[#4f46e5]">
            <Icon>
              <path d="M11.6646 2.33293V4.66585" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
              <path d="M16.3305 2.33293V4.66585" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
              <path d={svgPaths.pebdae0} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
              <path d="M6.99878 2.33293V4.66585" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
            </Icon>
          </Container1>
          <TextText text="Coffee" />
        </Button>
        <Button>
          <Container1 additionalClassNames="bg-[#4f46e5]">
            <Icon>
              <path d={svgPaths.p1c911bd0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33293" />
            </Icon>
          </Container1>
          <Wrapper additionalClassNames="h-[15.996px] w-[14.556px]">
            <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[7px] not-italic text-[#64748b] text-[12px] text-center top-[0.54px] whitespace-nowrap">Clinic</p>
          </Wrapper>
        </Button>
      </div>
    </div>
  );
}
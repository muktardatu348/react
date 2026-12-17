import Practice1 from "./reactTailwind/Practice1";
import PropsWithtailwind from "./reactTailwind/PropsWithtailwind";
function ReactTailwind() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 bg-black gap-6 p-6">
      <PropsWithtailwind
        name="Wireless Headphones"
        desc="High quality wireless headphones"
        price={49}
      />

      <PropsWithtailwind
        name="Smart Watch"
        desc="Track your daily activities"
        price={79}
      />

      <PropsWithtailwind
        name="Keyboard"
        desc="Mechanical gaming keyboard"
        price={35}
      />

      <PropsWithtailwind
        name="Mouse"
        desc="Wireless computer mouse"
        price={20}
      />

      <PropsWithtailwind
        name="Laptop"
        desc="Powerful laptop for developers"
        price={899}
      />
      <PropsWithtailwind
        name="Wireless Headphones"
        desc="High quality wireless headphones"
        price={49}
      />

      <PropsWithtailwind
        name="Smart Watch"
        desc="Track your daily activities"
        price={79}
      />

      <PropsWithtailwind
        name="Keyboard"
        desc="Mechanical gaming keyboard"
        price={35}
      />

      <PropsWithtailwind
        name="Mouse"
        desc="Wireless computer mouse"
        price={20}
      />

      <PropsWithtailwind
        name="Laptop"
        desc="Powerful laptop for developers"
        price={899}
      />

      {/* <Practice1 /> */}
    </div>
  );
}

export default ReactTailwind;

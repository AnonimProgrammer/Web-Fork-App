import './../index.css';

export default function EditorDescriptionPage() {
  return (
    <section className="w-full flex flex-col md:flex-row gap-12 py-25 bg-[#F4F4F4]">
      
      <div className="flex-1 flex flex-col gap-10 pl-20">
        
        <div className="flex items-start gap-[33.5px]">
          <img
            src="/search.png"
            alt="Created to Make The Web Better"
            className="w-[110px] object-contain"
          />
          <div>
            <h3 className="text-[16px] font-montserrat text-[#323232]">
              Created to Make The Web Better
            </h3>
            <p className="mt-2 text-[14px] font-montserrat text-[#848E97] max-w-[400px]">
              Aenean cursus imperdiet nisl id fermentum. Aliquam pharetra dui laoreet vulputate dignissim. Sed id metus id quam auctor molestie eget ut augue.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-[52px]">
          <img
            src="/powerful.png"
            alt="Incredibly Powerful Tool"
            className="w-[90px] object-contain"
          />
          <div>
            <h3 className="text-[16px] font-montserrat text-[#323232]">
              Incredibly Powerful Tool
            </h3>
            <p className="mt-2 text-[14px] font-montserrat text-[#848E97] max-w-[400px]">
              Maecenas eu dictum felis, a dignissim nibh. Mauris rhoncus felis odio, ut volutpat massa placerat ac. Curabitur dapibus iaculis mi gravida luctus. Aliquam erat volutpat. 
            </p>
          </div>
        </div>

        <div className="flex items-start gap-[81px]">
          <img
            src="/experemental.png"
            alt="Experimental Stuff"
            className="w-[60px] object-contain"
          />
          <div>
            <h3 className="text-[16px] font-montserrat text-[#323232]">
              Experimental Stuff
            </h3>
            <p className="mt-2 text-[14px] font-montserrat text-[#848E97] max-w-[400px]">
              Maecenas eu dictum felis, a dignissim nibh. Mauris rhoncus felis odio, ut volutpat massa placerat ac. Curabitur dapibus iaculis mi gravida luctus. Aliquam erat volutpat. 
            </p>
          </div>
        </div>

        <div className="flex items-start gap-[69px]">
          <img
            src="/better_web.png"
            alt="Created to Make The Web Better"
            className="w-[71px] object-contain"
          />
          <div>
            <h3 className="text-[16px] font-montserrat text-[#323232]">
              Created to Make The Web Better
            </h3>
            <p className="mt-2 text-[14px] font-montserrat text-[#848E97] max-w-[400px]">
              Maecenas eu dictum felis, a dignissim nibh. Mauris rhoncus felis odio, ut volutpat massa placerat ac. Curabitur dapibus iaculis mi gravida luctus. Aliquam erat volutpat. 
            </p>
          </div>
        </div>

      </div>

      <div className="flex-1 flex flex-col gap-8 justify-start">
        <h2 className="text-[48px] font-bold text-[#8D81AC] mb-4">
          {"<Here is what you get>"}
        </h2>
        <img
          src="/hello_fork_code.png"
          alt="Main Feature"
          className="w-full object-cover rounded-2xl shadow-md"
        />
      </div>

    </section>
  );
}

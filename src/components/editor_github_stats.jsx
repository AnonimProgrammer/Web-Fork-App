import GitHubStatButtons from "./github_stat_buttons.jsx";
import './../index.css';

export default function EditorGithubStats() {
  return (
    <section className="pb-[70px] flex flex-col pt-[150px] items-center bg-white text-black px-6 md:px-20">
      <h2 className="text-[54px] text-[#635C73] font-bold font-montserrat text-center uppercase">
        Revolutionary editor
      </h2>
      <p className="mt-6 text-center text-black font-lato text-[21px] leading-relaxed max-w-[861px]">
        Aenean cursus imperdiet nisl id fermentum. Aliquam pharetra dui laoreet 
        vulputate dignissim. Sed id metus id quam auctor molestie eget ut augue.
      </p>
      <div className="pt-[20px]">
      <GitHubStatButtons />
      </div>
    </section>
  );
}
import Options from "@/components/Main/Options";
import FileSearch from "./files/FileSearch";
import YoutubeTimestamp from "@/components/Main/YoutubeTimestamp";
import Server from "@/components/Main/Server";
import NameFormats from "@/components/Main/NameFormats";

export default function Home() {
  return (
    <>
      <Server />
      <Options />
      <YoutubeTimestamp />
      <NameFormats />
      <FileSearch />
    </>
  );
}

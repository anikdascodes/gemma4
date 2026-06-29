import "./index.css";
import { Composition } from "remotion";
import { RepoGraphDemo } from "./RepoGraphDemo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RepoGraphDemo"
        component={RepoGraphDemo}
        durationInFrames={960}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

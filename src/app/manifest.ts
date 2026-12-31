import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Gopal Gohil — Full-Stack Developer Portfolio",
    short_name: "Gopal.dev",
    description:
      "Official portfolio of Gopal Gohil (Gopal Umeshbhai Gohil) — Full-Stack Web & Mobile Developer from Vadodara, India.",
    start_url: "/",
    display: "standalone",
    background_color: "#08080a",
    theme_color: "#08080a",
  };
}

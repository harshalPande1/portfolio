import { skillGroups } from "@/data/portfolio";
import { Section } from "./Section";
import { SkillWall } from "./SkillWall";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <SkillWall groups={skillGroups} />
    </Section>
  );
}

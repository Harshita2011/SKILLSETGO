import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

type UserSkill = {
  skill: string;
  proficiency: "Basic" | "Intermediate" | "Expert";
};

type RequiredSkill = {
  skill: string;
  level: "Required" | "Recommended" | "Preferred";
};

type Skill = UserSkill | RequiredSkill;

function isUserSkill(skill: Skill): skill is UserSkill {
  return (skill as UserSkill).proficiency !== undefined;
}

const proficiencyMap = {
  Basic: { value: 33, color: "bg-yellow-500" },
  Intermediate: { value: 66, color: "bg-blue-500" },
  Expert: { value: 100, color: "bg-green-500" },
};

const levelMap = {
  Required: "destructive",
  Recommended: "default",
  Preferred: "secondary",
} as const;

export function SkillsList({ skills }: { skills: Skill[] }) {
  if (!skills || skills.length === 0) {
    return <p className="text-muted-foreground">No skills data available.</p>;
  }
  return (
    <ul className="space-y-4">
      {skills.map((item, index) => (
        <li key={index} className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-medium">{item.skill}</span>
            {isUserSkill(item) ? (
              <span className="text-sm text-muted-foreground">{item.proficiency}</span>
            ) : (
              <Badge variant={levelMap[item.level]}>{item.level}</Badge>
            )}
          </div>
          {isUserSkill(item) && (
            <Progress value={proficiencyMap[item.proficiency].value} className="h-2" />
          )}
        </li>
      ))}
    </ul>
  );
}

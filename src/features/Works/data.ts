import { type WorkData } from "./types";
import {
  AuthImg,
  BeeGameImg,
  EducationImg,
  GrpAiImg,
  NewsDigestImg,
} from "@/assets/images";

export const WORKS: WorkData[] = [
  {
    id: "education",
    image: EducationImg,
    tags: ["React", "WebSocket", "Redux", "FastAPI", "PostgreSQL", "MinIO"],
  },
  {
    id: "grp",
    image: GrpAiImg,
    tags: ["React", "Django", "Redux", "Pandas", "Scikit-learn", "PyTorch"],
  },
  {
    id: "auth",
    image: AuthImg,
    tags: ["React", "Django", "Celery", "Redux", "PostgreSQL"],
  },
  {
    id: "beegame",
    image: BeeGameImg,
    tags: ["React", "TypeScript", "Django", "Celery", "Playwright", "HTML5"],
  },
  {
    id: "digest",
    image: NewsDigestImg,
    tags: ["React", "TypeScript", "Django", "Celery", "PostgreSQL", "pgvector"],
  },
];

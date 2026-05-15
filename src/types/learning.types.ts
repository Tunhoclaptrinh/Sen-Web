import { BaseEntity } from "./index";

export interface LearningPath extends BaseEntity {
    title: string;
    description: string;
    thumbnail?: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    duration: string;
    modules: LearningModule[];
    enrolledCount: number;
    rating: number;
    category: string;
}

export interface LearningModule extends BaseEntity {
    title: string;
    description: string;
    type: 'video' | 'article' | 'quiz';
    content?: string;
    duration: string;
    order: number;
    isCompleted: boolean;
    pathId: number;
}

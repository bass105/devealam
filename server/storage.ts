import {
  type TeamMember,
  type InsertTeamMember,
  type GalleryItem,
  type InsertGalleryItem,
  type WorkProgram,
  type InsertWorkProgram,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllTeamMembers(): Promise<TeamMember[]>;
  getTeamMember(id: string): Promise<TeamMember | undefined>;
  createTeamMember(member: InsertTeamMember): Promise<TeamMember>;

  getAllGalleryItems(): Promise<GalleryItem[]>;
  getGalleryItem(id: string): Promise<GalleryItem | undefined>;
  createGalleryItem(item: InsertGalleryItem): Promise<GalleryItem>;

  getAllWorkPrograms(): Promise<WorkProgram[]>;
  getWorkProgram(id: string): Promise<WorkProgram | undefined>;
  createWorkProgram(program: InsertWorkProgram): Promise<WorkProgram>;
}

export class MemStorage implements IStorage {
  private teamMembers: Map<string, TeamMember>;
  private galleryItems: Map<string, GalleryItem>;
  private workPrograms: Map<string, WorkProgram>;

  constructor() {
    this.teamMembers = new Map();
    this.galleryItems = new Map();
    this.workPrograms = new Map();
    this.initializeData();
  }

  private initializeData() {
    const initialTeam: InsertTeamMember[] = [
      {
        name: "Ahmad Rizki",
        position: "Ketua",
        division: "Kepemimpinan",
        photo: "/generated_images/student_president_headshot.png",
        order: 1,
      },
      {
        name: "Siti Rahma",
        position: "Wakil Ketua",
        division: "Kepemimpinan",
        photo: "/generated_images/vice_president_headshot.png",
        order: 2,
      },
      {
        name: "Budi Santoso",
        position: "Sekretaris",
        division: "Administrasi",
        photo: "/generated_images/secretary_headshot.png",
        order: 3,
      },
      {
        name: "Dewi Lestari",
        position: "Bendahara",
        division: "Keuangan",
        photo: "/generated_images/treasurer_headshot.png",
        order: 4,
      },
      {
        name: "Eko Prasetyo",
        position: "Koordinator Acara",
        division: "Event & Program",
        photo: "/generated_images/events_coordinator_headshot.png",
        order: 5,
      },
      {
        name: "Fatimah Zahra",
        position: "Koordinator Media",
        division: "Komunikasi",
        photo: "/generated_images/media_coordinator_headshot.png",
        order: 6,
      },
    ];

    const initialGallery: InsertGalleryItem[] = [
      {
        title: "Workshop Kepemimpinan",
        description: "Pelatihan kepemimpinan untuk anggota BES",
        image: "/generated_images/leadership_workshop.png",
        category: "Workshop",
        order: 1,
      },
      {
        title: "Kegiatan Kolaborasi",
        description: "Siswa berkolaborasi dalam proyek tim",
        image: "/generated_images/student_collaboration_activity.png",
        category: "Kegiatan",
        order: 2,
      },
      {
        title: "Organisasi Event",
        description: "Persiapan acara sekolah besar",
        image: "/generated_images/event_organization_activity.png",
        category: "Event",
        order: 3,
      },
      {
        title: "Bakti Sosial",
        description: "Program pengabdian masyarakat",
        image: "/generated_images/community_service_activity.png",
        category: "Sosial",
        order: 4,
      },
      {
        title: "Turnamen Olahraga",
        description: "Kompetisi olahraga antar kelas",
        image: "/generated_images/sports_tournament_event.png",
        category: "Olahraga",
        order: 5,
      },
      {
        title: "Pameran Sains",
        description: "Presentasi proyek sains inovatif",
        image: "/generated_images/science_fair_exhibition.png",
        category: "Akademik",
        order: 6,
      },
      {
        title: "Pentas Budaya",
        description: "Pertunjukan seni dan budaya",
        image: "/generated_images/cultural_performance.png",
        category: "Budaya",
        order: 7,
      },
      {
        title: "Kampanye Lingkungan",
        description: "Aksi peduli lingkungan hidup",
        image: "/generated_images/environmental_campaign.png",
        category: "Lingkungan",
        order: 8,
      },
      {
        title: "Upacara Prestasi",
        description: "Penghargaan untuk siswa berprestasi",
        image: "/generated_images/achievement_ceremony.png",
        category: "Prestasi",
        order: 9,
      },
    ];

    const initialPrograms: InsertWorkProgram[] = [
      {
        title: "Pelatihan Kepemimpinan",
        description:
          "Program pengembangan kemampuan kepemimpinan untuk seluruh anggota BES melalui workshop intensif dan mentoring",
        status: "completed",
        date: "Januari 2024",
        order: 1,
      },
      {
        title: "Festival Budaya Sekolah",
        description:
          "Penyelenggaraan festival seni dan budaya tahunan yang melibatkan seluruh siswa dalam berbagai pertunjukan kreatif",
        status: "completed",
        date: "Februari 2024",
        order: 2,
      },
      {
        title: "Kampanye Peduli Lingkungan",
        description:
          "Gerakan hijau untuk meningkatkan kesadaran lingkungan dengan program daur ulang dan penghijauan sekolah",
        status: "in-progress",
        date: "Maret 2024",
        order: 3,
      },
      {
        title: "Kompetisi Inovasi Siswa",
        description:
          "Lomba proyek inovatif untuk mendorong kreativitas dan kemampuan problem-solving siswa",
        status: "in-progress",
        date: "April 2024",
        order: 4,
      },
      {
        title: "Bakti Sosial Komunitas",
        description:
          "Program pengabdian masyarakat dengan kegiatan sosial untuk membantu komunitas sekitar sekolah",
        status: "planned",
        date: "Mei 2024",
        order: 5,
      },
      {
        title: "Tech & Innovation Expo",
        description:
          "Pameran teknologi dan inovasi untuk memperkenalkan perkembangan digital kepada siswa",
        status: "planned",
        date: "Juni 2024",
        order: 6,
      },
    ];

    initialTeam.forEach((member) => {
      const id = randomUUID();
      this.teamMembers.set(id, { ...member, id });
    });

    initialGallery.forEach((item) => {
      const id = randomUUID();
      this.galleryItems.set(id, { ...item, id });
    });

    initialPrograms.forEach((program) => {
      const id = randomUUID();
      this.workPrograms.set(id, { ...program, id });
    });
  }

  async getAllTeamMembers(): Promise<TeamMember[]> {
    return Array.from(this.teamMembers.values()).sort((a, b) => a.order - b.order);
  }

  async getTeamMember(id: string): Promise<TeamMember | undefined> {
    return this.teamMembers.get(id);
  }

  async createTeamMember(insertMember: InsertTeamMember): Promise<TeamMember> {
    const id = randomUUID();
    const member: TeamMember = { ...insertMember, id };
    this.teamMembers.set(id, member);
    return member;
  }

  async getAllGalleryItems(): Promise<GalleryItem[]> {
    return Array.from(this.galleryItems.values()).sort((a, b) => a.order - b.order);
  }

  async getGalleryItem(id: string): Promise<GalleryItem | undefined> {
    return this.galleryItems.get(id);
  }

  async createGalleryItem(insertItem: InsertGalleryItem): Promise<GalleryItem> {
    const id = randomUUID();
    const item: GalleryItem = { ...insertItem, id };
    this.galleryItems.set(id, item);
    return item;
  }

  async getAllWorkPrograms(): Promise<WorkProgram[]> {
    return Array.from(this.workPrograms.values()).sort((a, b) => a.order - b.order);
  }

  async getWorkProgram(id: string): Promise<WorkProgram | undefined> {
    return this.workPrograms.get(id);
  }

  async createWorkProgram(
    insertProgram: InsertWorkProgram
  ): Promise<WorkProgram> {
    const id = randomUUID();
    const program: WorkProgram = { ...insertProgram, id };
    this.workPrograms.set(id, program);
    return program;
  }
}

export const storage = new MemStorage();

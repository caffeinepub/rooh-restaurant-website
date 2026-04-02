import type {
  ContactMessage,
  EventEnquiry,
  EventOffering,
  GalleryItem,
  MenuItem,
  Reservation,
} from "@/backend";
import { useActor } from "@/hooks/useActor";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ---- Menu Items ----
export function useMenuItems() {
  const { actor, isFetching } = useActor();
  return useQuery<MenuItem[]>({
    queryKey: ["menuItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMenuItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateMenuItem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      category: string;
      name: string;
      description: string;
      price: string;
      isAvailable: boolean;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.createMenuItem(
        data.category,
        data.name,
        data.description,
        data.price,
        data.isAvailable,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["menuItems"] }),
  });
}

export function useUpdateMenuItem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      category: string;
      name: string;
      description: string;
      price: string;
      isAvailable: boolean;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateMenuItem(
        data.id,
        data.category,
        data.name,
        data.description,
        data.price,
        data.isAvailable,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["menuItems"] }),
  });
}

export function useDeleteMenuItem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteMenuItem(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["menuItems"] }),
  });
}

// ---- Event Offerings ----
export function useEventOfferings() {
  const { actor, isFetching } = useActor();
  return useQuery<EventOffering[]>({
    queryKey: ["eventOfferings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllEventOfferings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateEventOffering() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      title: string;
      description: string;
      features: string[];
      imageUrl: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.createEventOffering(
        data.title,
        data.description,
        data.features,
        data.imageUrl,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["eventOfferings"] }),
  });
}

export function useUpdateEventOffering() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      title: string;
      description: string;
      features: string[];
      imageUrl: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateEventOffering(
        data.id,
        data.title,
        data.description,
        data.features,
        data.imageUrl,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["eventOfferings"] }),
  });
}

export function useDeleteEventOffering() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteEventOffering(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["eventOfferings"] }),
  });
}

// ---- Gallery Items ----
export function useGalleryItems() {
  const { actor, isFetching } = useActor();
  return useQuery<GalleryItem[]>({
    queryKey: ["galleryItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGalleryItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDeleteGalleryItem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteGalleryItem(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["galleryItems"] }),
  });
}

export function useUpdateGalleryItem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      caption: string;
      category: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateGalleryItem(data.id, data.caption, data.category);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["galleryItems"] }),
  });
}

// ---- Admin Read ----
export function useAllReservations() {
  const { actor, isFetching } = useActor();
  return useQuery<Reservation[]>({
    queryKey: ["allReservations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllReservations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllEventEnquiries() {
  const { actor, isFetching } = useActor();
  return useQuery<EventEnquiry[]>({
    queryKey: ["allEventEnquiries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllEventEnquiries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllContactMessages() {
  const { actor, isFetching } = useActor();
  return useQuery<ContactMessage[]>({
    queryKey: ["allContactMessages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllContactMessages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

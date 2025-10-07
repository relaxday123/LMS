import { db } from "@/drizzle/db"
import { UserRole, UserTable } from "@/drizzle/schema"
import { getUserIdTag } from "@/features/users/db/cache"
import { auth, clerkClient } from "@clerk/nextjs/server"
import { eq } from "drizzle-orm"
import { cacheTag } from "next/dist/server/use-cache/cache-tag"
import { redirect } from "next/navigation"

const client = await clerkClient()

export async function getCurrentUser({ allData = false } = {}) {
  // const { userId, sessionClaims, redirectToSignIn } = await auth()

  // if (userId != null && sessionClaims.dbId == null) {
  //   redirect("/api/clerk/syncUsers")
  // }

  // return {
  //   clerkUserId: userId,
  //   userId: sessionClaims?.dbId,
  //   role: sessionClaims?.role,
  //   user:
  //     allData && sessionClaims?.dbId != null
  //       ? await getUser(sessionClaims.dbId)
  //       : undefined,
  //   redirectToSignIn,
  // }
  const fakeUser = {
    clerkUserId: "clerk_7b1d9f1e3e56",
    userId: "7b1d9f1e-3e56-4c09-a9b2-1a2f3b4c5d01",
    role: "admin" as const,
    user: {
      id: "7b1d9f1e-3e56-4c09-a9b2-1a2f3b4c5d01",
      email: "admin@example.com",
      name: "Admin One",
      role: "admin" as const,
      imageUrl: "https://example.com/avatars/admin1.png",
      createdAt: new Date("2025-10-06T16:08:38.942Z"),
      updatedAt: new Date("2025-10-06T16:08:38.942Z")
    },
    redirectToSignIn: () => {}
  }

  return fakeUser
}

export function syncClerkUserMetadata(user: {
  id: string
  clerkUserId: string
  role: UserRole
}) {
  return client.users.updateUserMetadata(user.clerkUserId, {
    publicMetadata: {
      dbId: user.id,
      role: user.role,
    },
  })
}

async function getUser(id: string) {
  "use cache"
  cacheTag(getUserIdTag(id))
  console.log("Called")

  return db.query.UserTable.findFirst({
    where: eq(UserTable.id, id),
  })
}

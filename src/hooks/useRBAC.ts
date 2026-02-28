import { useStore } from "@/lib/store";
import { Role } from "@/lib/types";

export function useRBAC() {
    const currentUser = useStore((state) => state.currentUser);

    const hasRole = (role: Role) => {
        return currentUser?.role === role;
    };

    const hasAnyRole = (roles: Role[]) => {
        return currentUser && roles.includes(currentUser.role);
    };

    return {
        user: currentUser,
        isAuthenticated: !!currentUser,
        role: currentUser?.role,
        isAdmin: hasRole('admin'),
        isManager: hasRole('manager'), // Assuming manager role exists in types
        isMerchandiser: hasRole('merchandiser'),
        hasRole,
        hasAnyRole,
    };
}

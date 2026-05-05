import { useUserStore } from "@/stores/useStore";

export default function Contador() {
    const qtd = useUserStore((state) => state.users.length);

    return(
        <h1>
            {qtd}
        </h1>
    )
}
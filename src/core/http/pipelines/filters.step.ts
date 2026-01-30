import {FiltersExecutor} from "../../filters";
import {ExecutionContext} from "../execution-context";
import {Type} from "../../interfaces";
import {Container} from "../../container";

const filtersExecutor = new FiltersExecutor()

export async function executeFilters(
    error: any,
    context: ExecutionContext,
    ControllerClass: Function,
    handler: Function,
    globalFilters: Type[],
    container: Container,
): Promise<boolean> {
    return filtersExecutor.execute(
        error,
        context,
        ControllerClass,
        handler,
        globalFilters,
        container,
    );
}
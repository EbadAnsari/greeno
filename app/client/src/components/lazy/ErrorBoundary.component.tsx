import { Component, type ErrorInfo, type ReactNode } from "react";

interface FallbackProps {
	error: Error;

	resetErrorBoundary: () => void;
}

interface Props {
	children: ReactNode;
	fallback?: ReactNode;
	resetKeys?: unknown[];

	onError?: (error: Error, info: ErrorInfo) => void;
	fallbackRender?: (props: FallbackProps) => ReactNode;
}

interface State {
	error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
	state: State = { error: null };

	static getDerivedStateFromError(error: Error): State {
		return { error };
	}

	componentDidCatch(error: Error, info: ErrorInfo) {
		this.props.onError?.(error, info);
	}

	componentDidUpdate(prevProps: Props) {
		if (
			this.state.error &&
			this.props.resetKeys?.some(
				(key, index) => key !== prevProps.resetKeys?.[index],
			)
		) {
			this.reset();
		}
	}

	reset = () => this.setState({ error: null });

	render() {
		if (this.state.error) {
			return (
				this.props.fallbackRender?.({
					error: this.state.error,
					resetErrorBoundary: this.reset,
				}) ??
				this.props.fallback ?? <div>Something went wrong.</div>
			);
		}

		return this.props.children;
	}
}

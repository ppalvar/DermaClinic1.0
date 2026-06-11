import type { LoadingSpinnerProps } from '../../types';

export default function LoadingSpinner({ message = 'Loading…' }: LoadingSpinnerProps) {
    return (
        <div className="bo-loading">
            <span className="bo-loading__spinner" />
            {message}
        </div>
    );
}
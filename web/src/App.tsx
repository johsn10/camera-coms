import { useMessages } from './hooks/useMessages';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Radio } from 'lucide-react';

function App() {
  const { messages, loading, error } = useMessages();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Radio className="h-6 w-6 animate-pulse" />
            <h1 className="text-3xl font-bold">Camera Coms Dashboard</h1>
          </div>
          <p className="text-muted-foreground">Loading messages...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-lg w-full border-destructive">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-6 w-6 text-destructive" />
              <h2 className="text-xl font-semibold">Error connecting to Supabase</h2>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">{error.message}</p>
            <p className="text-sm">
              Make sure you've configured your environment variables in{' '}
              <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono">
                .env.local
              </code>
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Radio className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold tracking-tight">Camera Coms Dashboard</h1>
          </div>
          <p className="text-muted-foreground">
            Real-time messages from camera operators
          </p>
        </div>

        {/* Messages */}
        {messages.length === 0 ? (
          <Card className="p-12">
            <div className="text-center space-y-2">
              <Radio className="h-12 w-12 mx-auto text-muted-foreground opacity-50" />
              <p className="text-muted-foreground font-medium">
                No messages yet
              </p>
              <p className="text-sm text-muted-foreground">
                Waiting for messages from devices...
              </p>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <Card
                key={message.id}
                className={
                  message.is_urgent
                    ? 'border-destructive bg-destructive/5 animate-pulse'
                    : 'hover:shadow-md transition-shadow'
                }
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={message.is_urgent ? 'destructive' : 'secondary'}
                        className="font-mono text-xs"
                      >
                        {message.device_id.slice(0, 8)}
                      </Badge>
                      <Badge variant="outline" className="text-xs uppercase">
                        {message.type}
                      </Badge>
                      {message.is_urgent && (
                        <Badge variant="destructive" className="gap-1">
                          <AlertCircle className="h-3 w-3" />
                          URGENT
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">
                      {new Date(message.created_at).toLocaleTimeString()}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p
                    className={
                      message.is_urgent
                        ? 'text-lg font-semibold text-destructive'
                        : 'text-lg font-medium'
                    }
                  >
                    {message.content}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

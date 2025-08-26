import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Play, X } from "lucide-react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface VideoDemoModalProps {
  trigger: React.ReactNode;
}

export function VideoDemoModal({ trigger }: VideoDemoModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="max-w-4xl w-full p-0 bg-black border-0">
        <VisuallyHidden>
          <DialogTitle>TechTide Innovations Video Demo</DialogTitle>
          <DialogDescription>Watch our company overview and IT solutions demonstration video</DialogDescription>
        </VisuallyHidden>
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
            data-testid="button-close-video"
          >
            <X className="h-4 w-4" />
          </Button>
          
          <div className="aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/LXb3EKWsInQ?autoplay=1&rel=0&modestbranding=1"
              title="TechTide Innovations - IT Solutions Demo"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
              data-testid="video-demo-iframe"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface WatchDemoButtonProps {
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "default" | "lg";
  className?: string;
}

export function WatchDemoButton({ variant = "outline", size = "lg", className = "" }: WatchDemoButtonProps) {
  return (
    <VideoDemoModal
      trigger={
        <Button
          variant={variant}
          size={size}
          className={`group ${className}`}
          data-testid="button-watch-demo"
        >
          <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-200" />
          Watch Demo
        </Button>
      }
    />
  );
}
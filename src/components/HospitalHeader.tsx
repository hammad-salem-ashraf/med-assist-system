import { Activity, UserPlus, Calendar, Settings, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HospitalHeaderProps {
  currentUser?: {
    name: string;
    role: string;
    avatar?: string;
  };
  onRoleChange: (role: string) => void;
}

const HospitalHeader = ({ currentUser, onRoleChange }: HospitalHeaderProps) => {
  return (
    <header className="bg-[image:var(--gradient-header)] text-white shadow-[var(--shadow-medical)] sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Activity className="h-8 w-8" />
              <div>
                <h1 className="text-2xl font-bold">SmartCare HMS</h1>
                <p className="text-blue-100 text-sm">Integrated Healthcare Management</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {currentUser ? (
              <>
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                  <Bell className="h-4 w-4 mr-2" />
                  Notifications
                  <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 text-xs">3</Badge>
                </Button>
                
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className="font-medium">{currentUser.name}</p>
                    <p className="text-blue-100 text-sm capitalize">{currentUser.role}</p>
                  </div>
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                </div>
                
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                  <Settings className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <div className="flex space-x-2">
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                  Login
                </Button>
                <Button variant="secondary" size="sm">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Register
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default HospitalHeader;
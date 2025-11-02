import { useState } from 'react';
import { User, KeyRound, Shield } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner@2.0.3';

interface LoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLogin: (userType: 'parent' | 'driver' | 'admin') => void;
}

export function LoginDialog({ open, onOpenChange, onLogin }: LoginDialogProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState<'parent' | 'driver'>('parent');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLogin) {
      // Demo login - check for admin credentials
      if (email === 'admin@kidysmartcare.com' && password === 'admin') {
        toast.success('Chào mừng Quản Trị Viên!');
        onLogin('admin');
      } else {
        toast.success(`Chào mừng trở lại, ${userType === 'parent' ? 'Phụ huynh' : 'Tài xế'}!`);
        onLogin(userType);
      }
    } else {
      toast.success(`Tài khoản được tạo thành công! Chào mừng, ${name}!`);
      onLogin(userType);
    }

    // Reset form
    setEmail('');
    setPassword('');
    setName('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Chào Mừng Đến Kidy Smart Care</DialogTitle>
          <DialogDescription>
            {isLogin ? 'Đăng nhập vào tài khoản của bạn' : 'Tạo tài khoản mới'}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="login" onValueChange={(v) => setIsLogin(v === 'login')}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Đăng Nhập</TabsTrigger>
            <TabsTrigger value="register">Đăng Ký</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3 mb-4">
                <Button
                  type="button"
                  variant={userType === 'parent' ? 'default' : 'outline'}
                  onClick={() => setUserType('parent')}
                  className="w-full"
                >
                  <User className="h-4 w-4 mr-2" />
                  Phụ Huynh
                </Button>
                <Button
                  type="button"
                  variant={userType === 'driver' ? 'default' : 'outline'}
                  onClick={() => setUserType('driver')}
                  className="w-full"
                >
                  <KeyRound className="h-4 w-4 mr-2" />
                  Tài Xế
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password">Mật Khẩu</Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="text-sm text-muted-foreground bg-blue-50 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="h-4 w-4 text-blue-600" />
                  <span className="font-medium">Tài Khoản Demo:</span>
                </div>
                <p>Quản trị: admin@kidysmartcare.com / admin</p>
                <p className="text-xs mt-1">Hoặc đăng nhập với bất kỳ email nào</p>
              </div>

              <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600">
                Đăng nhập {userType === 'parent' ? 'Phụ Huynh' : 'Tài Xế'}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="register">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3 mb-4">
                <Button
                  type="button"
                  variant={userType === 'parent' ? 'default' : 'outline'}
                  onClick={() => setUserType('parent')}
                  className="w-full"
                >
                  <User className="h-4 w-4 mr-2" />
                  Phụ Huynh
                </Button>
                <Button
                  type="button"
                  variant={userType === 'driver' ? 'default' : 'outline'}
                  onClick={() => setUserType('driver')}
                  className="w-full"
                >
                  <KeyRound className="h-4 w-4 mr-2" />
                  Tài Xế
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="register-name">Họ và Tên</Label>
                <Input
                  id="register-name"
                  type="text"
                  placeholder="Nguyễn Văn A"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="register-email">Email</Label>
                <Input
                  id="register-email"
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="register-password">Mật Khẩu</Label>
                <Input
                  id="register-password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600">
                Tạo Tài Khoản
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

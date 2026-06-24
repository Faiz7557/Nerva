import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex max-md:flex-col">
      {/* Left: Branding */}
      <div className="w-1/2 max-md:w-full max-md:py-12 bg-gradient-to-br from-nerva-navy via-nerva-blue to-nerva-royal 
                      flex flex-col items-center justify-center p-12 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-20 -left-20 w-60 h-60 bg-nerva-teal/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-80 h-80 bg-nerva-cyan/10 rounded-full blur-3xl" />
        
        <div className="relative z-10 text-center">
          {/* Logo */}
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-nerva-teal to-nerva-cyan 
                          flex items-center justify-center shadow-lg">
            <span className="text-white text-4xl font-bold">N</span>
          </div>
          
          <h1 className="text-white text-4xl font-bold mb-3">NERVA</h1>
          <p className="text-nerva-teal text-lg font-medium mb-2">
            Nursing Education & Responsive Virtual Application
          </p>
          <p className="text-nerva-darkgray text-sm max-w-sm mx-auto">
            Platform pembelajaran klinis terintegrasi untuk mahasiswa keperawatan Indonesia
          </p>

          {/* Mascot Placeholder */}
          <div className="mt-10 flex justify-center gap-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-nerva-royal/30 flex items-center justify-center text-3xl mb-2">
                🐬
              </div>
              <p className="text-white text-xs font-medium">Nerix</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-nerva-teal/30 flex items-center justify-center text-3xl mb-2">
                🦈
              </div>
              <p className="text-white text-xs font-medium">Vayra</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Form */}
      <div className="w-1/2 max-md:w-full flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;

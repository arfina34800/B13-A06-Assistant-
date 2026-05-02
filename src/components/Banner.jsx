import BannerImg from '/src/assets/banner.png'
import PlaImg from '/src/assets/play.png'

const Banner = () => {
    return (
  <div className="grid grid-cols-2 items-center mt-12 gap-12">
   
   <div className="space-y-6">
    <p className="bg-[#E1E7FF] text-purple-400 rounded-full px-3 py-2">
      New: AI-Powered Tools Available</p> 

    <h1 className="text-7xl font-bold">Supercharge Your <br/>Digital Workflow</h1>

    <p className="text-gray-400"> Access premium AI tools, design assets, templates, and productivity <br/>
      software—all in one place. Start creating faster today.<br/>
      Explore Products</p>

      
      <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 transition">
              Explore Products
            </button>

            <div>
             
              <button className="flex gap-3 border border-purple-600 text-purple-600 px-6 py-3 rounded-full  transition">
                 <img src={PlaImg}  alt="" />
               Watch Demo
            </button>
            </div>
          </div>
   </div>



<div>
  <img className="max-h-[600px] w-full rounded-2xl" src={ BannerImg } alt="" />
</div>

</div>
    );


};


export default Banner;
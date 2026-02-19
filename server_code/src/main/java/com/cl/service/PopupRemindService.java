package com.cl.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.PopupRemindEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.PopupRemindView;


/**
 * 弹窗提醒
 *
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface PopupRemindService extends IService<PopupRemindEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<PopupRemindView> selectListView(QueryWrapper<PopupRemindEntity> wrapper);
   	
   	PopupRemindView selectView(@Param("ew") QueryWrapper<PopupRemindEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,QueryWrapper<PopupRemindEntity> wrapper);
   	

}

